'use client';

import { useState } from 'react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  async function handleSubmit(event) {
  event.preventDefault();

  if (password !== confirmPassword) {
    alert('Passwords do not match');
    return;
  }

  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      password,
    }),
  });

  const data = await response.json();

  if (response.ok) {
    alert('Account created successfully!');
  } else {
    alert(data.error || 'Registration failed');
  }
}

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="text-center">
          <p className="text-sm font-medium text-violet-600">
            Create Account
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Register
          </h1>

          <p className="mt-3 text-gray-500">
            Create your Next Store account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border bg-white p-6 shadow-sm"
        >
          <div>
            <label className="block font-medium text-gray-900">
              Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              placeholder="Your name"
              className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
            />
          </div>

          <div className="mt-5">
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

          <div className="mt-5">
            <label className="block font-medium text-gray-900">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              required
              placeholder="••••••••"
              className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700"
          >
            Create Account
          </button>
        </form>
      </div>
    </main>
  );
}