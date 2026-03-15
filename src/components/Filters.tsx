// This Component is for Filters , currently it handle seperatly for categories and sorting ,
//  But in future if we want to add multiple filters like brnads , gender etc. then we can enhance this compoenent,
// as we will pass array of url for dynamic data , can also pass options directly , query which has to be appended in URL , 
// title etc . to use for other filters also.
// But for Now i had build for categories and sort by only.


import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ApiRoutes } from "../constants/ApiRoutes";

interface Category {
  id: number;
  name: string;
  slug: string;
}

export default function Filters() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [openCategory, setOpenCategory] = useState(true);
  const [openSort, setOpenSort] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategories =
    searchParams.get("category")?.split(",").filter(Boolean) || [];

  const sort = searchParams.get("sort") || "";

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(ApiRoutes.categories);

      if (!res.ok) {
        throw new Error("Failed to fetch categories");
      }

      const data = await res.json();

      setCategories(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const updateParams = (updated: string[]) => {
    const params = new URLSearchParams(searchParams);

    if (updated.length) {
      params.set("category", updated.join(","));
    } else {
      params.delete("category");
    }

    setSearchParams(params);
  };

  const toggleCategory = (slug: string) => {
    let updated = [...selectedCategories];

    if (updated.includes(slug)) {
      updated = updated.filter((c) => c !== slug);
    } else {
      updated.push(slug);
    }

    updateParams(updated);
  };

  const updateSort = (value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) params.set("sort", value);
    else params.delete("sort");

    setSearchParams(params);
  };

  return (
    <div className="sticky top-24">
      <div className="bg-white border border-gray-200 rounded-lg p-4">

   
        <div className="flex items-center justify-between border-b pb-2 border-gray-200">
          <h2 className="font-semibold text-lg">Filters</h2>

          {searchParams.toString() && (
            <button
              onClick={() => setSearchParams({})}
              className="text-sm text-red-500 hover:text-red-600"
            >
              Clear
            </button>
          )}
        </div>
 
 {/* Th is sort feature */}
        <button
          onClick={() => setOpenSort(!openSort)}
          className="flex items-center justify-between w-full cursor-pointer py-3 font-medium"
        >
          Sort By
          {openSort ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {openSort && (
          <div className="space-y-2 text-sm mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="sort"
                checked={sort === "price_asc"}
                onChange={() => updateSort("price_asc")}
                className="accent-black"
              />
              Price Low → High
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="sort"
                checked={sort === "price_desc"}
                onChange={() => updateSort("price_desc")}
                className="accent-black"
              />
              Price High → Low
            </label>
          </div>
        )}


{/* This is Category Filter feature */}
        <button
          onClick={() => setOpenCategory(!openCategory)}
          className="flex items-center justify-between w-full cursor-pointer py-2 font-medium border-t border-gray-200 pt-3"
        >
          Categories
          {openCategory ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {openCategory && (
          <div className="space-y-2 mt-2 text-sm max-h-96 overflow-y-auto">

            {/* Loading */}
            {loading && (
              <p className="text-gray-500 text-sm">Loading categories...</p>
            )}

            {/* Error */}
            {error && (
              <div className="text-red-500 text-sm flex items-center justify-between">
                {error}
                <button
                  onClick={fetchCategories}
                  className="text-xs underline"
                >
                  Retry
                </button>
              </div>
            )}

            {/* No data */}
            {!loading && !error && categories.length === 0 && (
              <p className="text-gray-500 text-sm">No categories found</p>
            )}

            {/* Categories */}
            {!loading &&
              !error &&
              categories.map((cat) => {
                const active = selectedCategories.includes(cat.slug);

                return (
                  <label
                    key={cat.id}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleCategory(cat.slug)}
                      className="accent-black"
                    />
                    {cat.name}
                  </label>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}