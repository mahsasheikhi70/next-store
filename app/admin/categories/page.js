'use client';

import { useEffect, useState } from 'react';
import {
  ImagePlus,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [image, setImage] = useState('');
  const [preview, setPreview] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function loadCategories() {
    try {
      const response = await fetch('/api/categories', {
        cache: 'no-store',
      });

      const data = await response.json();

      if (response.ok) {
        setCategories(data);
      }
    } catch (error) {
      console.error('Load categories error:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function resetForm() {
    setName('');
    setSlug('');
    setImage('');
    setPreview('');
    setEditingId(null);
  }

  async function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!allowedTypes.includes(file.type)) {
      alert('Only JPG, PNG and WebP images are allowed.');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB.');
      event.target.value = '';
      return;
    }

    const localPreview = URL.createObjectURL(file);

    setPreview(localPreview);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/upload/category', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Failed to upload image.');
        setPreview(image || '');
        return;
      }

      setImage(data.image);
      setPreview(data.image);
    } catch (error) {
      console.error('Upload error:', error);

      alert('Failed to upload image.');

      setPreview(image || '');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (uploading) {
      alert('Please wait until the image finishes uploading.');
      return;
    }

    setSaving(true);

    try {
      const response = await fetch('/api/categories', {
        method: editingId ? 'PATCH' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: editingId,
          name,
          slug,
          image: image || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Something went wrong');
        return;
      }

      resetForm();
      await loadCategories();
    } catch (error) {
      console.error('Save category error:', error);
      alert('Failed to save category.');
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(category) {
    setEditingId(category.id);
    setName(category.name);
    setSlug(category.slug);
    setImage(category.image || '');
    setPreview(category.image || '');
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this category?'
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch('/api/categories', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Failed to delete category');
        return;
      }

      if (editingId === id) {
        resetForm();
      }

      await loadCategories();
    } catch (error) {
      console.error('Delete category error:', error);
      alert('Failed to delete category.');
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Admin Panel
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-950">
            Categories
          </h1>

          <p className="mt-3 text-gray-500">
            Manage your product categories.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[380px_1fr]">
          {/* FORM */}
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editingId ? 'Edit Category' : 'Add Category'}
              </h2>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* IMAGE */}
              <div>
                <label className="font-medium text-gray-900">
                  Category Image
                </label>

                <div className="mt-2">
                  {preview ? (
                    <div className="relative overflow-hidden rounded-2xl border bg-[#f7f5ff]">
                      <img
                        src={preview}
                        alt="Category preview"
                        className="h-48 w-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setImage('');
                          setPreview('');
                        }}
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm hover:bg-white"
                      >
                        <X size={18} />
                      </button>

                      {uploading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                          <div className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-gray-900">
                            Uploading...
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <label className="flex h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 transition hover:border-violet-300 hover:bg-violet-50">
                      <ImagePlus
                        size={32}
                        className="text-gray-400"
                      />

                      <span className="mt-3 text-sm font-medium text-gray-700">
                        Choose category image
                      </span>

                      <span className="mt-1 text-xs text-gray-400">
                        JPG, PNG or WebP — max 5MB
                      </span>

                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {preview && !uploading && (
                  <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-violet-300 hover:bg-violet-50">
                    <Upload size={16} />
                    Change Image

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* NAME */}
              <div>
                <label className="font-medium text-gray-900">
                  Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  placeholder="e.g. Smartphones"
                  className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                />
              </div>

              {/* SLUG */}
              <div>
                <label className="font-medium text-gray-900">
                  Slug
                </label>

                <input
                  type="text"
                  value={slug}
                  onChange={(event) => setSlug(event.target.value)}
                  required
                  placeholder="e.g. smartphones"
                  className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={uploading || saving}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  'Saving...'
                ) : editingId ? (
                  <>
                    <Pencil size={18} />
                    Update Category
                  </>
                ) : (
                  <>
                    <Plus size={18} />
                    Add Category
                  </>
                )}
              </button>
            </form>
          </div>

          {/* CATEGORY LIST */}
          <div className="rounded-2xl border bg-white shadow-sm">
            <div className="border-b p-6">
              <h2 className="text-xl font-bold text-gray-900">
                All Categories
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {categories.length} categories
              </p>
            </div>

            {loading ? (
              <div className="p-6 text-gray-500">
                Loading categories...
              </div>
            ) : categories.length === 0 ? (
              <div className="p-6 text-gray-500">
                No categories found.
              </div>
            ) : (
              <div className="divide-y">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-between gap-4 p-6"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {/* CATEGORY IMAGE */}
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f7f5ff]">
                        {category.image ? (
                          <img
                            src={category.image}
                            alt={category.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <ImagePlus
                              size={22}
                              className="text-gray-300"
                            />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-gray-900">
                          {category.name}
                        </h3>

                        <p className="mt-1 truncate text-sm text-gray-500">
                          /{category.slug}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(category)}
                        className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(category.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}