import { LeaderboardClient } from "@/components/leaderboard-client"
import { leaderboardPageSEO } from "@/components/seo-metadata"

export const metadata = leaderboardPageSEO

export default function LeaderboardPage() {
  return <LeaderboardClient />
}
