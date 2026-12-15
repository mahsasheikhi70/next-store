export default function AdminSettingsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Admin Panel
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-950">
            Settings
          </h1>

          <p className="mt-3 text-gray-500">
            Manage your store settings.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Store Settings
          </h2>

          <p className="mt-2 text-gray-500">
            Store settings will be added here.
          </p>
        </div>
      </div>
    </main>
  );
}