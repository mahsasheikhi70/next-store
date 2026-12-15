'use client';

import { useEffect, useState } from 'react';

export default function AdminSettingsPage() {
  const [storeName, setStoreName] = useState('');
  const [storeEmail, setStoreEmail] = useState('');
  const [storePhone, setStorePhone] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSettings() {
      const response = await fetch('/api/settings', {
        cache: 'no-store',
      });

      const data = await response.json();

      if (response.ok && data) {
        setStoreName(data.storeName || '');
        setStoreEmail(data.storeEmail || '');
        setStorePhone(data.storePhone || '');
      }

      setLoading(false);
    }

    loadSettings();
  }, []);
  async function handleSubmit(event) {
  event.preventDefault();

  const response = await fetch('/api/settings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      storeName,
      storeEmail,
      storePhone,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    alert(data.error || 'Failed to save settings');
    return;
  }

  alert('Settings saved successfully');
}

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Admin Panel
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-950">
            Settings
          </h1>

          <p className="mt-3 text-gray-500">
            Manage your store information.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Store Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Update your store contact information.
          </p>

          {loading ? (
            <p className="mt-6 text-gray-500">
              Loading settings...
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >
              <div>
                <label className="font-medium text-gray-900">
                  Store Name
                </label>

                <input
                  type="text"
                  value={storeName}
                  onChange={(event) =>
                    setStoreName(event.target.value)
                  }
                  placeholder="NextStore"
                  className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="font-medium text-gray-900">
                  Store Email
                </label>

                <input
                  type="email"
                  value={storeEmail}
                  onChange={(event) =>
                    setStoreEmail(event.target.value)
                  }
                  placeholder="hello@nextstore.com"
                  className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="font-medium text-gray-900">
                  Store Phone
                </label>

                <input
                  type="tel"
                  value={storePhone}
                  onChange={(event) =>
                    setStorePhone(event.target.value)
                  }
                  placeholder="+1 234 567 890"
                  className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                />
              </div>

              <button
                type="submit"
                className="rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700"
              >
                Save Settings
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}