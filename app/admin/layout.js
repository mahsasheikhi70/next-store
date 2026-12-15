import { redirect } from 'next/navigation';
import { getCurrentUser } from '../../src/lib/auth';

export default async function AdminLayout({ children }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  if (user.role.toUpperCase() !== 'ADMIN') {
    redirect('/');
  }

  return children;
}