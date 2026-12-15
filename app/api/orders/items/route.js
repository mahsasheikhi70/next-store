import { db } from '../../../../src/prisma/db';
import { requireAdmin } from '../../../../src/lib/admin';

export async function GET() {
  const auth = await requireAdmin();

  if (!auth.authorized) {
    return auth.response;
  }

  try {
    const items = await db.orm.public.OrderItem.all();
    const products = await db.orm.public.Product.all();

    const result = items.map((item) => ({
      ...item,

      product:
        products.find(
          (product) =>
            Number(product.id) === Number(item.productId)
        ) || null,
    }));

    return Response.json(result);
  } catch (error) {
    console.error('Get order items error:', error);

    return Response.json(
      { error: 'Failed to load order items' },
      { status: 500 }
    );
  }
}