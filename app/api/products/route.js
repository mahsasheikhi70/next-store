import { requireAdmin } from '../../../src/lib/admin';
import { getCachedProductsData } from '../../../src/lib/cache/products';
import { revalidateTag } from 'next/cache';
import { db } from '../../../src/prisma/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const categorySlug = searchParams.get('category');
    const search = searchParams.get('search') || '';
    const sort = searchParams.get('sort') || '';
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');

    const { products, categories } =
      await getCachedProductsData();

    let filteredProducts = [...products];

    // Category filter
    if (categorySlug) {
      const category = categories.find(
        (category) => category.slug === categorySlug
      );

      if (!category) {
        return Response.json([]);
      }

      filteredProducts = filteredProducts.filter(
        (product) =>
          Number(product.categoryId) === Number(category.id)
      );
    }

    // Search filter
    if (search) {
      const normalizedSearch = search.toLowerCase();

      filteredProducts = filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(normalizedSearch)
      );
    }

    // Price filter
    if (minPrice) {
      filteredProducts = filteredProducts.filter(
        (product) =>
          Number(product.price) >= Number(minPrice)
      );
    }

    if (maxPrice) {
      filteredProducts = filteredProducts.filter(
        (product) =>
          Number(product.price) <= Number(maxPrice)
      );
    }

    // Sorting
    if (sort === 'price-asc') {
      filteredProducts.sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    }

    if (sort === 'price-desc') {
      filteredProducts.sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    }

    if (sort === 'newest') {
      filteredProducts.sort(
        (a, b) => Number(b.id) - Number(a.id)
      );
    }

    const productsWithCategory = filteredProducts.map(
      (product) => {
        const category = categories.find(
          (category) =>
            Number(category.id) ===
            Number(product.categoryId)
        );

        return {
          ...product,
          category: category?.name || null,
        };
      }
    );

    return Response.json(productsWithCategory);
  } catch (error) {
    console.error('Get products error:', error);

    return Response.json(
      { error: 'Failed to load products' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const auth = await requireAdmin();

  if (!auth.authorized) {
    return auth.response;
  }

  try {
    const body = await request.json();

    const product = await db.orm.public.Product.create({
      name: body.name,
      slug: body.slug,
      price: Number(body.price),
      stock: Number(body.stock),
      categoryId: Number(body.categoryId),
      image: body.image || null,
    });

    revalidateTag('products');

    return Response.json(product, { status: 201 });
  } catch (error) {
    console.error('Create product error:', error);

    return Response.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const auth = await requireAdmin();

  if (!auth.authorized) {
    return auth.response;
  }

  try {
    const { id } = await request.json();

    await db.orm.public.Product
      .where({ id: Number(id) })
      .delete();

    revalidateTag('products');

    return Response.json({ success: true });
  } catch (error) {
    console.error('Delete product error:', error);

    return Response.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  const auth = await requireAdmin();

  if (!auth.authorized) {
    return auth.response;
  }

  try {
    const body = await request.json();

    const product = await db.orm.public.Product
      .where({ id: Number(body.id) })
      .update({
        name: body.name,
        slug: body.slug,
        price: Number(body.price),
        stock: Number(body.stock),
        categoryId: Number(body.categoryId),
        image: body.image || null,
      });

    revalidateTag('products');

    return Response.json(product);
  } catch (error) {
    console.error('Update product error:', error);

    return Response.json(
      { error: 'Failed to update product' },
      { status: 500 }
    );
  }
}