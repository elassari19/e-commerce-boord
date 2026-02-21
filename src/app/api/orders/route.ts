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

    let whereClause = '';
    const params: string[] = [];
    
    if (search) {
      whereClause = `WHERE o."orderNumber" ILIKE $1 OR c."firstName" ILIKE $1 OR c."lastName" ILIKE $1 OR c.email ILIKE $1`;
      params.push(`%${search}%`);
    }

    if (status && status !== 'All') {
      whereClause += whereClause ? ` AND o.status::text = $${params.length + 1}` : `WHERE o.status::text = $${params.length + 1}`;
      params.push(status);
    }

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
    `;

    const orders = await AppDataSource.query(ordersQuery, params);

    const countQuery = `
      SELECT COUNT(*) as count 
      FROM "order" o
      JOIN customer c ON c.id = o."customerId"
      ${whereClause}
    `;
    
    const countResult = await AppDataSource.query(countQuery, params);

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
      total: parseInt(countResult[0]?.count || 0)
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
