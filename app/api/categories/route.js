import { requireAdmin } from "../../../src/lib/admin";
import { getCachedCategoriesData } from "../../../src/lib/cache/categories";
import { db } from "../../../src/prisma/db";
import { revalidateTag } from "next/cache";

export async function GET() {
  try {
    const { categories, products } =
      await getCachedCategoriesData();

    const categoriesWithCount = categories.map((category) => ({
      ...category,
      productCount: products.filter(
        (product) =>
          Number(product.categoryId) === Number(category.id)
      ).length,
    }));

    return Response.json(categoriesWithCount);
  } catch (error) {
    console.error("Get categories error:", error);

    return Response.json(
      { error: "Failed to load categories" },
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

    const category = await db.orm.public.Category.create({
      name: body.name,
      slug: body.slug,
      image: body.image || null,
    });

    revalidateTag("categories");
    revalidateTag("products");

    return Response.json(category, { status: 201 });
  } catch (error) {
    console.error("Create category error:", error);

    return Response.json(
      { error: "Failed to create category" },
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

    const category = await db.orm.public.Category
      .where({ id: Number(body.id) })
      .update({
        name: body.name,
        slug: body.slug,
        image: body.image || null,
      });

    revalidateTag("categories");
    revalidateTag("products");

    return Response.json(category);
  } catch (error) {
    console.error("Update category error:", error);

    return Response.json(
      { error: "Failed to update category" },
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

    await db.orm.public.Category
      .where({ id: Number(id) })
      .delete();

    revalidateTag("categories");
    revalidateTag("products");

    return Response.json({ success: true });
  } catch (error) {
    console.error("Delete category error:", error);

    return Response.json(
      { error: "Failed to delete category" },
      { status: 500 }
    );
  }
}