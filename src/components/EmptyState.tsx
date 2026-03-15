import { PackageSearch } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">

      <PackageSearch size={48} className="text-gray-400 mb-4" />

      <h2 className="text-lg font-semibold text-gray-800">
        No products found
      </h2>

      <p className="text-gray-500 text-sm mt-2">
        Try changing filters or categories
      </p>

    </div>
  );
}