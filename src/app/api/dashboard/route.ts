import "reflect-metadata";
import { NextRequest, NextResponse } from "next/server";
import { AppDataSource } from "../../../server/data-source";

export async function GET(request: NextRequest) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const totalRevenueResult = await AppDataSource.query(`
      SELECT COALESCE(SUM("totalAmount"), 0) as total 
      FROM "order" 
      WHERE "status"::text != $1
    `, ['Cancelled']);

    const totalOrdersResult = await AppDataSource.query(`
      SELECT COUNT(*) as count FROM "order"
    `);

    const totalProductsResult = await AppDataSource.query(`
      SELECT COUNT(*) as count FROM product
    `);

    const topProducts = await AppDataSource.query(`
      SELECT 
        p.id as "productId",
        p.name,
        p.sku,
        p.price,
        p.stock,
        COALESCE(SUM(oi.quantity), 0) as "totalSold",
        COALESCE(SUM(oi."totalPrice"), 0) as earnings
      FROM order_item oi
      JOIN product p ON p.id = oi."productId"
      GROUP BY p.id, p.name, p.sku, p.price, p.stock
      ORDER BY SUM(oi.quantity) DESC
      LIMIT 4
    `);

    const categorySales = await AppDataSource.query(`
      SELECT 
        c.id as "categoryId",
        c.name,
        COALESCE(SUM(oi."totalPrice"), 0) as sales
      FROM order_item oi
      JOIN product p ON p.id = oi."productId"
      JOIN category c ON c.id::text = p."categoryId"
      GROUP BY c.id, c.name
    `);

    const totalCategorySales = categorySales.reduce(
      (sum: number, cat: any) => sum + parseFloat(cat.sales || 0),
      0
    );

    const categoriesWithPercent = categorySales.map((cat: any) => ({
      name: cat.name,
      sales: parseFloat(cat.sales || 0),
      percent:
        totalCategorySales > 0
          ? ((parseFloat(cat.sales || 0) / totalCategorySales) * 100).toFixed(2)
          : "0.00",
    }));

    const previousSalesResult = await AppDataSource.query(`
      SELECT COALESCE(SUM("totalAmount"), 0) as total 
      FROM "order" 
      WHERE "createdAt" >= NOW() - INTERVAL '14 days'
      AND "createdAt" < NOW() - INTERVAL '7 days'
      AND "status"::text != $1
    `, ['Cancelled']);

    const currentSales = parseFloat(totalRevenueResult[0]?.total || 0);
    const prevSales = parseFloat(previousSalesResult[0]?.total || 0);
    const trendPercent = prevSales > 0 ? ((currentSales - prevSales) / prevSales) * 100 : 0;

    return NextResponse.json({
      totalRevenue: currentSales,
      totalOrders: parseInt(totalOrdersResult[0]?.count || 0),
      totalProducts: parseInt(totalProductsResult[0]?.count || 0),
      trendPercent: trendPercent.toFixed(2),
      topProducts: topProducts.map((p: any) => ({
        name: p.name,
        sku: p.sku,
        stock: parseInt(p.stock),
        price: parseFloat(p.price),
        totalSold: parseInt(p.totalSold),
        earnings: parseFloat(p.earnings),
      })),
      categories: categoriesWithPercent,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
