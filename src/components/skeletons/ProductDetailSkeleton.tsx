export default function ProductDetailSkeleton (){
    return (
          <div className="grid md:grid-cols-2 gap-10 animate-pulse mt-5">
        <div className="bg-gray-200 h-96 rounded-xl" />

        <div className="flex flex-col gap-4">
          <div className="h-4 w-24 bg-gray-200 rounded" />
          <div className="h-6 w-3/4 bg-gray-200 rounded" />
          <div className="h-4 w-32 bg-gray-200 rounded" />

          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded w-full" />
            <div className="h-3 bg-gray-200 rounded w-full" />
            <div className="h-3 bg-gray-200 rounded w-5/6" />
          </div>

          <div className="h-6 w-24 bg-gray-200 rounded" />
          <div className="h-10 w-40 bg-gray-200 rounded-lg" />
        </div>
      </div>
    )
}