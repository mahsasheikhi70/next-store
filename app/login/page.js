
'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
         if (data.user.role.toUpperCase() === 'ADMIN') {
           window.location.href = '/admin';
         } else {
           window.location.href = '/';
         }
    } else {
        alert(data.error || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Something went wrong. Please try again.');
    }
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="text-center">
          <p className="text-sm font-medium text-violet-600">
            Welcome Back
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Login
          </h1>

          <p className="mt-3 text-gray-500">
            Login to your Next Store account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border bg-white p-6 shadow-sm"
        >
          <div>
            <label className="block font-medium text-gray-900">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
            />
          </div>

          <div className="mt-5">
            <label className="block font-medium text-gray-900">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              placeholder="••••••••"
              className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}

