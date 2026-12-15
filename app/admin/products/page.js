'use client';

import { useEffect, useState } from 'react';
import {
  ImagePlus,
  Upload,
  X,
} from 'lucide-react';

export default function AddProductPage() {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [preview, setPreview] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [editingProduct, setEditingProduct] = useState(null);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function loadData() {
    try {
      const categoriesResponse = await fetch('/api/categories', {
        cache: 'no-store',
      });

      const categoriesData = await categoriesResponse.json();

      if (categoriesResponse.ok) {
        setCategories(categoriesData);
      }

      const productsResponse = await fetch('/api/products', {
        cache: 'no-store',
      });

      const productsData = await productsResponse.json();

      if (productsResponse.ok) {
        setProducts(productsData);
      }
    } catch (error) {
      console.error('Load data error:', error);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!editingProduct) {
      return;
    }

    setName(editingProduct.name || '');
    setSlug(editingProduct.slug || '');
    setPrice(editingProduct.price ?? '');
    setStock(editingProduct.stock ?? '');
    setImage(editingProduct.image || '');
    setPreview(editingProduct.image || '');
    setCategoryId(editingProduct.categoryId || '');
  }, [editingProduct]);

  function resetForm() {
    setName('');
    setSlug('');
    setPrice('');
    setStock('');
    setCategoryId('');
    setImage('');
    setPreview('');
    setEditingProduct(null);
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

      const response = await fetch('/api/upload/product', {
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
      console.error('Upload product image error:', error);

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
      const response = await fetch('/api/products', {
        method: editingProduct ? 'PATCH' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: editingProduct?.id,
          name,
          slug,
          price,
          stock,
          categoryId,
          image: image || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.error ||
            (editingProduct
              ? 'Failed to update product'
              : 'Failed to create product')
        );

        return;
      }

      alert(
        editingProduct
          ? 'Product updated successfully'
          : 'Product created successfully'
      );

      await loadData();

      resetForm();
    } catch (error) {
      console.error('Save product error:', error);

      alert(
        editingProduct
          ? 'Failed to update product'
          : 'Failed to create product'
      );
    } finally {
      setSaving(false);
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      !categoryFilter ||
      product.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="mx-auto max-w-7xl p-8">
      <div className="mb-8">
        <p className="text-sm font-medium text-violet-600">
          Admin Panel
        </p>

        <h1 className="mt-1 text-4xl font-bold text-gray-900">
          Product Management
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your products, prices, stock and categories.
        </p>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Products
          </p>

          <p className="mt-2 text-3xl font-bold">
            {products.length}
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Stock
          </p>

          <p className="mt-2 text-3xl font-bold">
            {products.reduce(
              (total, product) =>
                total + Number(product.stock || 0),
              0
            )}
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">
            Categories
          </p>

          <p className="mt-2 text-3xl font-bold">
            {categories.length}
          </p>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* FORM */}
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              {editingProduct
                ? 'Edit Product'
                : 'Add Product'}
            </h2>

            {editingProduct && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Cancel editing"
              >
                <X size={20} />
              </button>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >
            {/* PRODUCT IMAGE */}
            <div>
              <label className="block font-medium">
                Product Image
              </label>

              <div className="mt-2">
                {preview ? (
                  <div className="relative overflow-hidden rounded-2xl border bg-[#f7f5ff]">
                    <img
                      src={preview}
                      alt="Product preview"
                      className="h-64 w-full object-contain p-6"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setImage('');
                        setPreview('');
                      }}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm hover:bg-white"
                      aria-label="Remove image"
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
                  <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 transition hover:border-violet-300 hover:bg-violet-50">
                    <ImagePlus
                      size={36}
                      className="text-gray-400"
                    />

                    <span className="mt-3 text-sm font-medium text-gray-700">
                      Choose product image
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
              <label className="block font-medium">
                Product Name
              </label>

              <input
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                placeholder="iPhone 15 Pro"
                required
              />
            </div>

            {/* SLUG */}
            <div>
              <label className="block font-medium">
                Slug
              </label>

              <input
                value={slug}
                onChange={(event) =>
                  setSlug(event.target.value)
                }
                className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                placeholder="iphone-15-pro"
                required
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="block font-medium">
                Category
              </label>

              <select
                value={categoryId}
                onChange={(event) =>
                  setCategoryId(event.target.value)
                }
                className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                required
              >
                <option value="">
                  Select a category
                </option>

                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id}
                  >
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* PRICE */}
            <div>
              <label className="block font-medium">
                Price
              </label>

              <input
                type="number"
                value={price}
                onChange={(event) =>
                  setPrice(event.target.value)
                }
                className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                placeholder="999"
                min="0"
                required
              />
            </div>

            {/* STOCK */}
            <div>
              <label className="block font-medium">
                Stock
              </label>

              <input
                type="number"
                value={stock}
                onChange={(event) =>
                  setStock(event.target.value)
                }
                className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
                placeholder="10"
                min="0"
                required
              />
            </div>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={uploading || saving}
                className="rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? 'Saving...'
                  : editingProduct
                    ? 'Update Product'
                    : 'Add Product'}
              </button>

              {editingProduct && (
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={saving}
                  className="rounded-lg bg-gray-200 px-6 py-3 font-medium text-gray-800 hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* PRODUCTS LIST */}
        <section>
          <h2 className="text-2xl font-bold">
            Products
          </h2>

          <div className="mt-4 flex gap-3">
            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search products..."
              className="w-full rounded-lg border p-3 outline-none focus:border-violet-500"
            />

            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(event.target.value)
              }
              className="rounded-lg border p-3 outline-none focus:border-violet-500"
            >
              <option value="">
                All Categories
              </option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.name}
                >
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6 space-y-4">
            {filteredProducts.length === 0 ? (
              <div className="rounded-xl border bg-white p-6 text-center text-gray-500">
                No products found.
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    {/* PRODUCT THUMBNAIL */}
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f7f5ff]">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-contain p-2"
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
                      <h3 className="truncate font-semibold">
                        {product.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {product.category} · $
                        {product.price} · Stock:{' '}
                        {product.stock}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(product);
                      }}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        const confirmed =
                          window.confirm(
                            `Are you sure you want to delete "${product.name}"?`
                          );

                        if (!confirmed) {
                          return;
                        }

                        try {
                          const response =
                            await fetch(
                              '/api/products',
                              {
                                method: 'DELETE',
                                headers: {
                                  'Content-Type':
                                    'application/json',
                                },
                                body: JSON.stringify({
                                  id: product.id,
                                }),
                              }
                            );

                          if (response.ok) {
                            setProducts(
                              (currentProducts) =>
                                currentProducts.filter(
                                  (item) =>
                                    item.id !== product.id
                                )
                            );

                            if (
                              editingProduct?.id ===
                              product.id
                            ) {
                              resetForm();
                            }
                          } else {
                            const data =
                              await response.json();

                            alert(
                              data.error ||
                                'Failed to delete product.'
                            );
                          }
                        } catch (error) {
                          console.error(
                            'Delete product error:',
                            error
                          );

                          alert(
                            'Failed to delete product.'
                          );
                        }
                      }}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}