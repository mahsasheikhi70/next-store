import AddToCartButton from "../../../components/store/AddToCartButton";
export default async function ProductPage({ params }) {
  const { slug } = await params;

  const response = await fetch('http://localhost:3000/api/products', {
    cache: 'no-store',
  });

  const products = await response.json();

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <main className="mx-auto max-w-6xl p-8">
        <h1 className="text-3xl font-bold">Product Not Found</h1>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl p-8">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-2xl bg-gray-50 p-10">
          <img
            src={product.image || '/products/placeholder.jpg'}
            alt={product.name}
            className="h-full w-full object-contain"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold text-gray-900">
            {product.name}
          </h1>

          <p className="mt-6 text-3xl font-bold text-violet-600">
            ${product.price}
          </p>

          <p className="mt-6 leading-7 text-gray-600">
            {product.description || 'No description available for this product.'}
          </p>

          <p className="mt-6 text-gray-600">
            Stock: {product.stock}
          </p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </main>
  );
}