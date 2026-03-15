// This is the Main page or we can say products listing page , where user can filter by category and sort by price.
// here we are fetching products according to the filters and sorting appended in the URL query.
// Also handled Error and loading of products.
// From here user can add to cart and if the product is already in the cart then user can increase and decrease the quantity.
import { AlertCircle, RefreshCcw, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Filters from "../components/Filters";
import { ProductCard } from "../components/ProductCard";
import ProductSkeleton from "../components/skeletons/ProductSkeletons";
import { ApiRoutes } from "../constants/ApiRoutes";
import type { Product } from "../types/Product";
import MobileFiltersDrawer from "../components/MobileFilterDrawer";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openFilters, setOpenFilters] = useState(false);

  const [searchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "";

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      let data: Product[] = [];

      if (!category) {
        const res = await fetch(ApiRoutes.products);
        data = await res.json();
      } else {
        const slugs = category.split(",");

        const requests = slugs.map((slug) =>
          fetch(`${ApiRoutes.products}?categorySlug=${slug}`).then((res) =>
            res.json()
          )
        );

        const results = await Promise.all(requests);
        data = results.flat();
      }

      if (sort === "price_asc") data.sort((a, b) => a.price - b.price);
      if (sort === "price_desc") data.sort((a, b) => b.price - a.price);

      setProducts(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, sort]);



  return (
    <div className="max-w-7xl mx-auto flex gap-5 px-4 py-4">
        <aside className="hidden lg:block w-64 shrink-0">

 <Filters />
        </aside>

       <MobileFiltersDrawer
        open={openFilters}
        onClose={() => setOpenFilters(false)}
      />

        <section className="flex-1 ">
          <div className="lg:hidden sticky top-20 bg-white z-20 py-2" >

              <button
                onClick={() => setOpenFilters(true)}
                className="flex  items-center gap-2 p-2 border border-gray-200  px-4 py-2 rounded-md text-sm "
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>
          </div>

    
          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 ">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          )}

     
          {error && (
            <div className="flex flex-col items-center justify-center py-24 text-center">

              <AlertCircle size={48} className="text-red-500 mb-4" />

              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Something went wrong
              </h2>

              <p className="text-gray-500 mb-6">{error}</p>

              <button
                onClick={fetchProducts}
                className="flex items-center gap-2 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                <RefreshCcw size={16} />
                Retry
              </button>

            </div>
          )}

      
          {!loading && !error && products.length === 0 && <EmptyState />}

   
          {!loading && !error && products.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 ">

              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}

            </div>
          )}

        </section>


    </div>
  );
}