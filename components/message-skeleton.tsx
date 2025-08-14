import { Skeleton } from "@/components/ui/skeleton"

interface MessageSkeletonProps {
  isOwn?: boolean
}

export function MessageSkeleton({ isOwn = false }: MessageSkeletonProps) {
  return (
    <div className={`flex gap-2 ${isOwn ? "justify-end" : "justify-start"}`}>
      {!isOwn && <Skeleton className="h-8 w-8 rounded-full mt-1" />}
      <div className={`flex flex-col max-w-[70%] ${isOwn ? "items-end" : "items-start"}`}>
        <div className="rounded-2xl p-4 space-y-2 bg-muted">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-3 w-16 mt-1" />
      </div>
    </div>
  )
}
