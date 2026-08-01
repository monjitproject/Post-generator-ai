/**
 * Skeleton loader component
 * Provides animated placeholder states for loading content
 */

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`animate-pulse rounded-md bg-muted ${className}`}
      {...props}
    />
  )
}

export function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {[...Array(lines)].map((_, i) => (
        <Skeleton key={i} className={`h-4 w-full ${i === 0 ? 'h-6 w-2/3' : ''}`} />
      ))}
    </div>
  )
}

export function ImageSkeleton({ className }: { className?: string }) {
  return (
    <Skeleton className={`aspect-video ${className}`} />
  )
}

export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={`rounded-lg border border-border bg-card p-6 ${className}`}>
      <Skeleton className="mb-4 h-8 w-3/4" />
      <Skeleton className="mb-2 h-4 w-full" />
      <Skeleton className="mb-2 h-4 w-5/6" />
      <Skeleton className="h-4 w-4/6" />
    </div>
  )
}
