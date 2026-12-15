import { getCurrentUser } from './auth';

export async function requireAdmin() {
  const user = await getCurrentUser();

  if (!user) {
    return {
      authorized: false,
      response: Response.json(
        { error: 'Unauthorized' },
        { status: 401 }
      ),
    };
  }

  if (user.role?.toUpperCase() !== 'ADMIN') {
    return {
      authorized: false,
      response: Response.json(
        { error: 'Forbidden' },
        { status: 403 }
      ),
    };
  }

  return {
    authorized: true,
    user,
  };
}