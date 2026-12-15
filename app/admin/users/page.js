'use client';

import { useEffect, useState } from 'react';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      const response = await fetch('/api/users', {
        cache: 'no-store',
      });

      const data = await response.json();

      if (response.ok) {
        setUsers(data);
      }

      setLoading(false);
    }

    loadUsers();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Admin Panel
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-950">
            Users
          </h1>

          <p className="mt-3 text-gray-500">
            View registered users.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border bg-white shadow-sm">
          <div className="border-b p-6">
            <h2 className="text-xl font-bold text-gray-900">
              All Users
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {users.length} users
            </p>
          </div>

          {loading ? (
            <div className="p-6 text-gray-500">
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="p-6 text-gray-500">
              No users found.
            </div>
          ) : (
            <div className="divide-y">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between gap-4 p-6"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {user.name || 'No name'}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {user.email}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      user.role?.toUpperCase() === 'ADMIN'
                        ? 'bg-violet-100 text-violet-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {user.role}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}