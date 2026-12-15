import { unstable_cache } from "next/cache";
import { db } from "../../prisma/db";

export const getCachedProductsData = unstable_cache(
  async () => {
    const products = await db.orm.public.Product.all();
    const categories = await db.orm.public.Category.all();

    return {
      products,
      categories,
    };
  },
  ["store-products-data"],
  {
    revalidate: 60,
    tags: ["products"],
  }
);