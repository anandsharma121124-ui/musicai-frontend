export default function SkeletonLoader({ count = 1, variant = 'song' }) {
  if (variant === 'song') {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="bg-surface rounded-lg overflow-hidden">
            <div className="skeleton w-full aspect-square"></div>
            <div className="p-3 space-y-2">
              <div className="skeleton h-4 w-full"></div>
              <div className="skeleton h-3 w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex gap-4 bg-surface p-3 rounded">
            <div className="skeleton w-12 h-12 rounded flex-shrink-0"></div>
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-1/2"></div>
              <div className="skeleton h-3 w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
