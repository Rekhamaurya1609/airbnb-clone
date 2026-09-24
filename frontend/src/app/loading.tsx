export default function Loading() {
  return (
    <main className="max-w-7xl mx-auto px-6 sm:px-10 md:px-14 py-8 animate-pulse">
      {/* Header skeleton */}
      <div className="h-8 w-2/3 bg-gray-200 rounded-lg mb-4" />
      <div className="h-4 w-1/3 bg-gray-200 rounded mb-6" />

      {/* Hero grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[420px] rounded-2xl overflow-hidden mb-8">
        <div className="md:col-span-2 bg-gray-200 h-full" />
        <div className="hidden md:grid grid-cols-2 col-span-2 gap-2 h-full">
          <div className="bg-gray-200 h-full" />
          <div className="bg-gray-200 h-full" />
          <div className="bg-gray-200 h-full" />
          <div className="bg-gray-200 h-full" />
        </div>
      </div>

      {/* Content skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-6 w-1/2 bg-gray-200 rounded" />
          <div className="h-4 w-3/4 bg-gray-200 rounded" />
          <div className="h-32 bg-gray-100 rounded-xl" />
        </div>
        <div className="h-96 bg-gray-100 border border-gray-200 rounded-2xl p-6" />
      </div>
    </main>
  );
}
