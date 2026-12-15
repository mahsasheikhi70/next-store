import { db } from '../../../src/prisma/db';

export async function GET() {
  try {
    const users = await db.orm.public.User.all();

    const safeUsers = users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    }));

    return Response.json(safeUsers);
  } catch (error) {
    console.error('Users error:', error);

    return Response.json(
      { error: 'Failed to load users' },
      { status: 500 }
    );
  }
}