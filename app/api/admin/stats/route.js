import { db } from '../../../../src/prisma/db';

export async function GET() {
  try {
    const products = await db.orm.public.Product.all();
    const categories = await db.orm.public.Category.all();

    const totalStock = products.reduce(
      (total, product) => total + product.stock,
      0
    );

    return Response.json({
      products: products.length,
      categories: categories.length,
      totalStock,
    });
  } catch (error) {
    console.error('Admin stats error:', error);

    return Response.json(
      { error: 'Failed to load admin stats' },
      { status: 500 }
    );
  }
}