export default function DashboardLoading() {
  return (
    <main className="space-y-4">
      <div className="h-8 w-1/3 animate-pulse rounded bg-gray-200" />
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-20 animate-pulse rounded border bg-white" />
        ))}
      </div>
    </main>
  );
}
