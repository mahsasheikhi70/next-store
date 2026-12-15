import { getCurrentUser } from '../../src/lib/auth';

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Please login first
          </h1>

          <p className="mt-3 text-gray-500">
            You need to login to view your profile.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-violet-600">
          My Account
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Welcome!
        </h1>

        <div className="mt-6 space-y-3">
          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Role:</strong> {user.role}
          </p>

          <p>
            <strong>User ID:</strong> {user.userId}
          </p>
        </div>
      </div>
    </main>
  );
}