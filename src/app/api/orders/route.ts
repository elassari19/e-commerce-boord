import "reflect-metadata";
import { NextRequest, NextResponse } from "next/server";
import { AppDataSource } from "../../../server/data-source";

export async function GET(request: NextRequest) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const dateFrom = searchParams.get('dateFrom') || '';
    const dateTo = searchParams.get('dateTo') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const export_ = searchParams.get('export');

    let whereClause = '';
    const params: string[] = [];
    let paramIndex = 1;
    
    if (search) {
      whereClause = `WHERE o."orderNumber" ILIKE $${paramIndex} OR c."firstName" ILIKE $${paramIndex} OR c."lastName" ILIKE $${paramIndex} OR c.email ILIKE $${paramIndex}`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    if (status && status !== 'All') {
      whereClause += whereClause ? ` AND o.status::text = $${paramIndex}` : `WHERE o.status::text = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    if (dateFrom) {
      whereClause += whereClause ? ` AND o."createdAt" >= $${paramIndex}` : `WHERE o."createdAt" >= $${paramIndex}`;
      params.push(dateFrom);
      paramIndex++;
    }

    if (dateTo) {
      whereClause += whereClause ? ` AND o."createdAt" <= $${paramIndex}` : `WHERE o."createdAt" <= $${paramIndex}`;
      params.push(dateTo + ' 23:59:59');
      paramIndex++;
    }

    // Get total count for pagination
    const countQuery = `
      SELECT COUNT(*) as count 
      FROM "order" o
      JOIN customer c ON c.id = o."customerId"
      ${whereClause}
    `;
    const countResult = await AppDataSource.query(countQuery, params);
    const total = parseInt(countResult[0]?.count || 0);
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;

    const ordersQuery = `
      SELECT 
        o.id,
        o."orderNumber" as "orderId",
        o.status,
        o."paymentMethod",
        o."paymentLast4",
        o."totalAmount",
        o."createdAt",
        c.id as "customerId",
        c."firstName",
        c."lastName",
        c.email
      FROM "order" o
      JOIN customer c ON c.id = o."customerId"
      ${whereClause}
      ORDER BY o."createdAt" DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const orders = await AppDataSource.query(ordersQuery, params);

    // Export as CSV
    if (export_ === 'csv') {
      const csvHeader = 'Order ID,Customer Name,Email,Date,Payment Method,Last4,Status,Amount\n';
      const csvRows = orders.map((order: any) => 
        `${order.orderId},"${order.firstName} ${order.lastName}",${order.email},${new Date(order.createdAt).toLocaleDateString()},${order.paymentMethod},${order.paymentLast4 || ''},${order.status},${order.totalAmount}`
      ).join('\n');
      
      return new NextResponse(csvHeader + csvRows, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=orders.csv',
        },
      });
    }

    return NextResponse.json({
      orders: orders.map((order: any) => ({
        id: order.orderId,
        customer: {
          name: `${order.firstName} ${order.lastName}`,
          email: order.email,
          avatar: `${order.firstName[0]}${order.lastName[0]}`
        },
        date: new Date(order.createdAt).toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric' 
        }),
        payment: {
          method: order.paymentMethod,
          last4: order.paymentLast4 || ''
        },
        status: order.status,
        amount: `$${parseFloat(order.totalAmount).toFixed(2)}`
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages
      }
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const body = await request.json();
    const { customerId, products, paymentMethod, paymentLast4, status } = body;

    if (!customerId || !products || !paymentMethod) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Generate order number
    const countResult = await AppDataSource.query(`SELECT COUNT(*) as count FROM "order"`);
    const orderNumber = `#ORD-${7653 + parseInt(countResult[0].count)}`;

    // Calculate total amount
    let totalAmount = 0;
    for (const item of products) {
      totalAmount += item.price * item.quantity;
    }

    // Insert order
    const orderId = crypto.randomUUID();
    await AppDataSource.query(
      `INSERT INTO "order" (id, "orderNumber", "customerId", status, "paymentMethod", "paymentLast4", "totalAmount", currency, "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())`,
      [orderId, orderNumber, customerId, status || 'Pending', paymentMethod, paymentLast4 || '', totalAmount, 'USD']
    );

    // Insert order items
    for (const item of products) {
      const itemId = crypto.randomUUID();
      await AppDataSource.query(
        `INSERT INTO order_item (id, "orderId", "productId", quantity, "unitPrice", "totalPrice", "createdAt")
         VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
        [itemId, orderId, item.productId, item.quantity, item.price, item.price * item.quantity]
      );
    }

    return NextResponse.json({ success: true, orderId, orderNumber });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
