import "reflect-metadata";
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { headers } from 'next/headers';
import { AppDataSource } from "../../../../server/data-source";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-01-28.clover',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

async function getOrCreateGuestCustomer(email: string) {
  const existingCustomer = await AppDataSource.query(
    `SELECT id FROM customer WHERE email = $1 LIMIT 1`,
    [email]
  );

  if (existingCustomer.length > 0) {
    return existingCustomer[0].id;
  }

  const customerId = crypto.randomUUID();
  await AppDataSource.query(
    `INSERT INTO customer (id, "firstName", "lastName", email, "createdAt", "updatedAt")
     VALUES ($1, 'Guest', 'Customer', $2, NOW(), NOW())`,
    [customerId, email]
  );

  return customerId;
}

async function createOrder(session: Stripe.Checkout.Session) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const customerEmail = session.customer_email || session.customer_details?.email || 'guest@example.com';
    const customerId = await getOrCreateGuestCustomer(customerEmail);

    const metadata = session.metadata;
    const items = metadata?.items ? JSON.parse(metadata.items) : [];

    if (items.length === 0) {
      console.log('No items in session metadata');
      return;
    }

    const countResult = await AppDataSource.query(`SELECT COUNT(*) as count FROM "order"`);
    const orderNumber = `#ORD-${8000 + parseInt(countResult[0].count)}`;

    const orderId = crypto.randomUUID();
    const totalAmount = session.amount_total ? session.amount_total / 100 : 0;

    await AppDataSource.query(
      `INSERT INTO "order" (id, "orderNumber", "customerId", status, "paymentMethod", "totalAmount", currency, "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())`,
      [orderId, orderNumber, customerId, 'Pending', 'card', totalAmount, 'USD']
    );

    for (const item of items) {
      const productId = item.id;

      const productResult = await AppDataSource.query(
        `SELECT price, stock FROM product WHERE id = $1`,
        [productId]
      );

      if (productResult.length > 0) {
        const product = productResult[0];
        const newStock = Math.max(0, parseInt(product.stock) - item.quantity);

        await AppDataSource.query(
          `UPDATE product SET stock = $1 WHERE id = $2`,
          [newStock, productId]
        );

        const itemId = crypto.randomUUID();
        await AppDataSource.query(
          `INSERT INTO order_item (id, "orderId", "productId", quantity, "unitPrice", "totalPrice", "createdAt")
           VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
          [itemId, orderId, productId, item.quantity, product.price, product.price * item.quantity]
        );
      }
    }

    console.log(`Order ${orderNumber} created successfully`);
  } catch (error) {
    console.error('Error creating order:', error);
  }
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log('Payment successful for session:', session.id);
      await createOrder(session);
      break;
    }
    case 'payment_intent.succeeded': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log('PaymentIntent succeeded:', paymentIntent.id);
      break;
    }
    case 'payment_intent.payment_failed': {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log('Payment failed:', paymentIntent.id);
      break;
    }
    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
