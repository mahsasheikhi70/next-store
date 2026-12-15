import { db } from '../../../src/prisma/db';
import { getCurrentUser } from '../../../src/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return Response.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (user.role !== 'ADMIN') {
      return Response.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    const orders = await db.orm.public.Order.all();

    return Response.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);

    return Response.json(
      { error: 'Failed to load orders' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return Response.json(
        { error: 'Please login first' },
        { status: 401 }
      );
    }

    const body = await request.json();

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return Response.json(
        { error: 'Order must contain at least one item.' },
        { status: 400 }
      );
    }

    const items = [];

    for (const item of body.items) {
      const productId = Number(item.productId);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(productId) ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        return Response.json(
          { error: 'Invalid order item.' },
          { status: 400 }
        );
      }

      const product = await db.orm.public.Product
        .where({ id: productId })
        .first();

      if (!product) {
        return Response.json(
          { error: `Product ${productId} was not found.` },
          { status: 400 }
        );
      }

      if (quantity > Number(product.stock)) {
        return Response.json(
          {
            error: `Not enough stock for "${product.name}".`,
          },
          { status: 400 }
        );
      }

      items.push({
        productId: product.id,
        quantity,
        price: Number(product.price),
      });
    }

    const total = items.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

    const order = await db.orm.public.Order.create({
      userId: Number(user.userId),
      total,
      status: 'PENDING',
    });

    for (const item of items) {
      await db.orm.public.OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      });
    }

    return Response.json(
      {
        success: true,
        order,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create order error:', error);

    return Response.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
  
}
export async function PATCH(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return Response.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (user.role !== 'ADMIN') {
      return Response.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    const body = await request.json();

    const orderId = Number(body.id);
    const status = body.status;

    const allowedStatuses = [
      'PENDING',
      'PROCESSING',
      'SHIPPED',
      'DELIVERED',
      'CANCELLED',
    ];

    if (!Number.isInteger(orderId)) {
      return Response.json(
        { error: 'Invalid order ID.' },
        { status: 400 }
      );
    }

    if (!allowedStatuses.includes(status)) {
      return Response.json(
        { error: 'Invalid order status.' },
        { status: 400 }
      );
    }

    const order = await db.orm.public.Order
      .where({ id: orderId })
      .update({
        status,
      });

    return Response.json(order);
  } catch (error) {
    console.error('Update order status error:', error);

    return Response.json(
      { error: 'Failed to update order status' },
      { status: 500 }
    );
  }
}