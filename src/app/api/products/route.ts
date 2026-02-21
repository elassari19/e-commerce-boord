import "reflect-metadata";
import { NextRequest, NextResponse } from "next/server";
import { AppDataSource } from "../../../server/data-source";

export async function PUT(request: NextRequest) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const body = await request.json();
    const { id, name, sku, description, price, stock, status, categoryId } = body;

    if (!id || !name || !sku || price === undefined || stock === undefined) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const stockStatus = stock === 0 ? 'Out of Stock' : stock < 10 ? 'Low Stock' : 'In Stock';

    await AppDataSource.query(
      `UPDATE product SET name = $1, sku = $2, description = $3, price = $4, stock = $5, status = $6, "stockStatus" = $7, "categoryId" = $8, "updatedAt" = NOW() WHERE id = $9`,
      [name, sku, description || '', price, stock, status || 'Active', stockStatus, categoryId || null, id]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required" },
        { status: 400 }
      );
    }

    await AppDataSource.query(`DELETE FROM product WHERE id = $1`, [id]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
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
    const { name, sku, description, price, stock, status, categoryId } = body;

    if (!name || !sku || price === undefined || stock === undefined) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const stockStatus = stock === 0 ? 'Out of Stock' : stock < 10 ? 'Low Stock' : 'In Stock';

    const result = await AppDataSource.query(
      `INSERT INTO product (id, name, sku, description, price, stock, status, "stockStatus", "categoryId", "createdAt", "updatedAt")
       VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
       RETURNING id`,
      [name, sku, description || '', price, stock, status || 'Active', stockStatus, categoryId || null]
    );

    return NextResponse.json({ 
      success: true, 
      product: { id: result[0].id, name, sku, status: status || 'Active' } 
    });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const category = searchParams.get('category') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const export_ = searchParams.get('export');

    let whereClause = '';
    const params: string[] = [];
    let paramIndex = 1;

    if (search) {
      whereClause = `WHERE (p.name ILIKE $${paramIndex} OR p.sku ILIKE $${paramIndex} OR p.description ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    if (status && status !== 'All') {
      whereClause += whereClause ? ` AND p.status::text = $${paramIndex}` : `WHERE p.status::text = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    if (category && category !== 'All') {
      whereClause += whereClause ? ` AND c.name = $${paramIndex}` : `WHERE c.name = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as count 
      FROM product p
      LEFT JOIN category c ON c.id::text = p."categoryId"
      ${whereClause}
    `;
    const countResult = await AppDataSource.query(countQuery, params);
    const total = parseInt(countResult[0]?.count || 0);
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;

    const productsQuery = `
      SELECT 
        p.id,
        p.name,
        p.description,
        p.sku,
        p.price,
        p.stock,
        p.status,
        p."stockStatus",
        p.image,
        c.name as category
      FROM product p
      LEFT JOIN category c ON c.id::text = p."categoryId"
      ${whereClause}
      ORDER BY p."createdAt" DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const products = await AppDataSource.query(productsQuery, params);

    // Export as CSV
    if (export_ === 'csv') {
      const csvHeader = 'SKU,Product Name,Description,Category,Price,Stock,Status,Stock Status\n';
      const csvRows = products.map((p: any) => 
        `${p.sku},"${p.name}","${p.description || ''}",${p.category},${p.price},${p.stock},${p.status},${p.stockStatus}`
      ).join('\n');
      
      return new NextResponse(csvHeader + csvRows, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=products.csv',
        },
      });
    }

    return NextResponse.json({
      products: products.map((p: any) => ({
        id: p.id,
        sku: p.sku,
        name: p.name,
        description: p.description,
        price: parseFloat(p.price),
        stock: p.stock,
        status: p.status,
        stockStatus: p.stockStatus,
        category: p.category || 'Uncategorized',
        image: p.image
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages
      }
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
