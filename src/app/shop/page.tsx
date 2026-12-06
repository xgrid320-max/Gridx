import { ProductCard } from "@/components/shop/ProductCard";
import { getProducts } from "@/lib/supabase/queries";

export const metadata = { title: "Shop — GridX Creatives" };

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">Shop</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">GridX Apparel &amp; Merch</h1>
      <p className="mt-4 max-w-xl text-ink-secondary">
        T-shirts, hoodies and merchandise — printed in-house. Delivery across Addis Ababa and Nekemte.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
