import { db } from '../../../../src/prisma/db';
import { getCurrentUser } from '../../../../src/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return Response.json(
        { error: 'Please login first' },
        { status: 401 }
      );
    }

    const userId = Number(user.userId);

    const orders = await db.orm.public.Order
      .where({ userId })
      .all();

    const orderItems = await db.orm.public.OrderItem.all();
    const products = await db.orm.public.Product.all();

    const userOrders = orders.map((order) => ({
      ...order,

      items: orderItems
        .filter(
          (item) => Number(item.orderId) === Number(order.id)
        )
        .map((item) => ({
          ...item,

          product:
            products.find(
              (product) =>
                Number(product.id) === Number(item.productId)
            ) || null,
        })),
    }));

    return Response.json(userOrders);
  } catch (error) {
    console.error('Get my orders error:', error);

    return Response.json(
      { error: 'Failed to load your orders' },
      { status: 500 }
    );
  }
}