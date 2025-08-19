import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function LeaderboardItemSkeleton() {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center space-x-4">
          {/* Rank */}
          <div className="flex-shrink-0">
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
          
          {/* Project Info */}
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <div className="flex items-center space-x-2">
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
          
          {/* Score */}
          <div className="flex-shrink-0 text-right space-y-1">
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-4 w-12" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function LeaderboardSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 10 }).map((_, index) => (
        <LeaderboardItemSkeleton key={index} />
      ))}
    </div>
  )
}
