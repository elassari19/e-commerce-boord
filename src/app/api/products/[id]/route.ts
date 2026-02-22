import "reflect-metadata";
import { NextRequest, NextResponse } from "next/server";
import { AppDataSource } from "@/server/data-source";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const { id } = await params;

    const products = await AppDataSource.query(
      `SELECT 
        p.id,
        p.name,
        p.description,
        p.sku,
        p.price,
        p.stock,
        p.status,
        p."stockStatus",
        p.image,
        c.id as "categoryId",
        c.name as category
      FROM product p
      LEFT JOIN category c ON c.id::text = p."categoryId"
      WHERE p.id = $1`,
      [id]
    );

    if (products.length === 0) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    const product = products[0];

    // Get related products from same category
    const relatedProducts = await AppDataSource.query(
      `SELECT 
        p.id,
        p.name,
        p.price,
        p.image,
        c.name as category
      FROM product p
      LEFT JOIN category c ON c.id::text = p."categoryId"
      WHERE c.name = $1 AND p.id != $2
      LIMIT 4`,
      [product.category, id]
    );

    return NextResponse.json({
      product: {
        id: product.id,
        sku: product.sku,
        name: product.name,
        description: product.description,
        price: parseFloat(product.price),
        stock: product.stock,
        status: product.status,
        stockStatus: product.stockStatus,
        category: product.category || 'Uncategorized',
        categoryId: product.categoryId,
        image: product.image
      },
      relatedProducts: relatedProducts.map((p: any) => ({
        id: p.id,
        name: p.name,
        price: parseFloat(p.price),
        category: p.category,
        image: p.image
      }))
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}
