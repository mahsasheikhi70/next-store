import { unstable_cache } from "next/cache";
import { db } from "../../prisma/db";

export const getCachedCategoriesData = unstable_cache(
  async () => {
    const categories = await db.orm.public.Category.all();
    const products = await db.orm.public.Product.all();

    return {
      categories,
      products,
    };
  },
  ["store-categories-data"],
  {
    revalidate: 60,
    tags: ["categories"],
  }
);