import "reflect-metadata";
import { NextRequest, NextResponse } from "next/server";
import { AppDataSource } from "../../../server/data-source";

export async function GET() {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const products = await AppDataSource.query(`
      SELECT id, name, sku, price, stock
      FROM product
      WHERE stock > 0
      ORDER BY name ASC
    `);

    return NextResponse.json({
      products: products.map((p: any) => ({
        id: p.id,
        name: p.name,
        sku: p.sku,
        price: parseFloat(p.price),
        stock: p.stock
      }))
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
