interface SkeletonLoaderProps {
  rows?: number;
  className?: string;
}

export default function SkeletonLoader({
  rows = 5,
  className = "",
}: SkeletonLoaderProps) {
  return (
    <div
      className={`space-y-3 ${className}`}
      aria-busy="true"
      aria-label="Loading"
    >
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={`skeleton-${i}`}
          className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse"
          style={{ opacity: 1 - i * 0.12 }}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 ${className}`}
    >
      <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-3" />
      <div className="h-7 w-1/2 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-2" />
      <div className="h-3 w-2/3 bg-slate-100 dark:bg-slate-700/60 rounded animate-pulse" />
    </div>
  );
}
