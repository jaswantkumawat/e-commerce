export default function ProductSkeleton() {
  return (
    <div className="animate-pulse border border-gray-200 rounded-lg p-3">
      <div className="bg-gray-200 h-40 w-full rounded-md mb-3" />
      <div className="bg-gray-200 h-4 w-3/4 mb-2 rounded" />
      <div className="bg-gray-200 h-4 w-1/2 rounded" />
    </div>
  );
}