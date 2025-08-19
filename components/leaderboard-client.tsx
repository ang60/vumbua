"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { 
  Trophy,
  Medal,
  Star,
  ThumbsUp,
  TrendingUp,
  Users,
  Award,
  Crown,
  Eye,
  ArrowRight,
  Lightbulb,
  Code,
  TrendingUp as TrendingUpIcon
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect } from "react"
import { LeaderboardSkeleton } from "@/components/leaderboard-skeleton"
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/page-transition"
import { HoverCard } from "@/components/ui/animated-card"

// Mock leaderboard data
const mockJudgeScores = [
  {
    id: 1,
    rank: 1,
    title: "EcoTech - Smart Waste Management",
    team: ["Sarah Mwangi", "John Doe", "Alice Smith"],
    score: 9.2,
    maxScore: 10,
    track: "prototype",
    tags: ["AI", "Sustainability", "IoT"],
    previousRank: 1,
    trend: "stable"
  },
  {
    id: 2,
    rank: 2,
    title: "HealthAI - Disease Prediction",
    team: ["David Kim", "Maria Garcia"],
    score: 8.8,
    maxScore: 10,
    track: "market-ready",
    tags: ["Healthcare", "ML", "Medical"],
    previousRank: 3,
    trend: "up"
  },
  {
    id: 3,
    rank: 3,
    title: "GreenEnergy - Solar Panel Optimizer",
    team: ["Rachel Green", "Chandler Bing", "Joey Tribbiani"],
    score: 8.5,
    maxScore: 10,
    track: "market-ready",
    tags: ["Energy", "IoT", "Sustainability"],
    previousRank: 2,
    trend: "down"
  },
  {
    id: 4,
    rank: 4,
    title: "MedTech - Patient Care Platform",
    team: ["Dr. Strange", "Wong"],
    score: 8.1,
    maxScore: 10,
    track: "market-ready",
    tags: ["Healthcare", "Mobile", "Patient Care"],
    previousRank: 4,
    trend: "stable"
  },
  {
    id: 5,
    rank: 5,
    title: "FinTech - Budget Tracker",
    team: ["Lisa Chen", "Mike Davis"],
    score: 7.9,
    maxScore: 10,
    track: "prototype",
    tags: ["Finance", "Mobile", "Analytics"],
    previousRank: 6,
    trend: "up"
  },
  {
    id: 6,
    rank: 6,
    title: "AgriTech - Crop Monitoring System",
    team: ["Peter Parker", "Mary Jane"],
    score: 7.6,
    maxScore: 10,
    track: "prototype",
    tags: ["Agriculture", "IoT", "Monitoring"],
    previousRank: 5,
    trend: "down"
  },
  {
    id: 7,
    rank: 7,
    title: "EduTech - Learning Platform",
    team: ["Alex Johnson", "Emma Wilson", "Tom Brown"],
    score: 7.3,
    maxScore: 10,
    track: "ideation",
    tags: ["Education", "AI", "Personalization"],
    previousRank: 7,
    trend: "stable"
  },
  {
    id: 8,
    rank: 8,
    title: "SmartCity - Traffic Management",
    team: ["Monica Geller", "Ross Geller"],
    score: 7.0,
    maxScore: 10,
    track: "ideation",
    tags: ["Smart City", "IoT", "Traffic"],
    previousRank: 8,
    trend: "stable"
  },
  {
    id: 9,
    rank: 9,
    title: "LogiTech - Supply Chain Optimizer",
    team: ["Bruce Wayne", "Alfred Pennyworth"],
    score: 6.8,
    maxScore: 10,
    track: "prototype",
    tags: ["Logistics", "AI", "Optimization"],
    previousRank: 9,
    trend: "stable"
  },
  {
    id: 10,
    rank: 10,
    title: "GameTech - Educational Gaming",
    team: ["Tony Stark", "Pepper Potts"],
    score: 6.5,
    maxScore: 10,
    track: "ideation",
    tags: ["Gaming", "Education", "Entertainment"],
    previousRank: 10,
    trend: "stable"
  }
]

const mockStudentVotes = [
  {
    id: 1,
    rank: 1,
    title: "GreenEnergy - Solar Panel Optimizer",
    team: ["Rachel Green", "Chandler Bing", "Joey Tribbiani"],
    votes: 156,
    track: "market-ready",
    tags: ["Energy", "IoT", "Sustainability"],
    previousRank: 2,
    trend: "up"
  },
  {
    id: 2,
    rank: 2,
    title: "EcoTech - Smart Waste Management",
    team: ["Sarah Mwangi", "John Doe", "Alice Smith"],
    votes: 142,
    track: "prototype",
    tags: ["AI", "Sustainability", "IoT"],
    previousRank: 1,
    trend: "down"
  },
  {
    id: 3,
    rank: 3,
    title: "HealthAI - Disease Prediction",
    team: ["David Kim", "Maria Garcia"],
    votes: 128,
    track: "market-ready",
    tags: ["Healthcare", "ML", "Medical"],
    previousRank: 3,
    trend: "stable"
  },
  {
    id: 4,
    rank: 4,
    title: "FinTech - Budget Tracker",
    team: ["Lisa Chen", "Mike Davis"],
    votes: 115,
    track: "prototype",
    tags: ["Finance", "Mobile", "Analytics"],
    previousRank: 5,
    trend: "up"
  },
  {
    id: 5,
    rank: 5,
    title: "MedTech - Patient Care Platform",
    team: ["Dr. Strange", "Wong"],
    votes: 98,
    track: "market-ready",
    tags: ["Healthcare", "Mobile", "Patient Care"],
    previousRank: 4,
    trend: "down"
  },
  {
    id: 6,
    rank: 6,
    title: "EduTech - Learning Platform",
    team: ["Alex Johnson", "Emma Wilson", "Tom Brown"],
    votes: 87,
    track: "ideation",
    tags: ["Education", "AI", "Personalization"],
    previousRank: 6,
    trend: "stable"
  },
  {
    id: 7,
    rank: 7,
    title: "AgriTech - Crop Monitoring System",
    team: ["Peter Parker", "Mary Jane"],
    votes: 76,
    track: "prototype",
    tags: ["Agriculture", "IoT", "Monitoring"],
    previousRank: 7,
    trend: "stable"
  },
  {
    id: 8,
    rank: 8,
    title: "SmartCity - Traffic Management",
    team: ["Monica Geller", "Ross Geller"],
    votes: 65,
    track: "ideation",
    tags: ["Smart City", "IoT", "Traffic"],
    previousRank: 8,
    trend: "stable"
  },
  {
    id: 9,
    rank: 9,
    title: "GameTech - Educational Gaming",
    team: ["Tony Stark", "Pepper Potts"],
    votes: 54,
    track: "ideation",
    tags: ["Gaming", "Education", "Entertainment"],
    previousRank: 10,
    trend: "up"
  },
  {
    id: 10,
    rank: 10,
    title: "LogiTech - Supply Chain Optimizer",
    team: ["Bruce Wayne", "Alfred Pennyworth"],
    votes: 43,
    track: "prototype",
    tags: ["Logistics", "AI", "Optimization"],
    previousRank: 9,
    trend: "down"
  }
]

const getTrackIcon = (track: string) => {
  switch (track) {
    case "ideation":
      return Lightbulb
    case "prototype":
      return Code
    case "market-ready":
      return TrendingUpIcon
    default:
      return TrendingUpIcon
  }
}

const getTrackColor = (track: string) => {
  switch (track) {
    case "ideation":
      return "text-blue-600"
    case "prototype":
      return "text-green-600"
    case "market-ready":
      return "text-purple-600"
    default:
      return "text-gray-600"
  }
}

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case "up":
      return <TrendingUp className="h-4 w-4 text-green-600" />
    case "down":
      return <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
    default:
      return <TrendingUp className="h-4 w-4 text-gray-400" />
  }
}

const getRankBadge = (rank: number) => {
  if (rank === 1) {
    return (
      <div className="flex items-center justify-center w-8 h-8 bg-yellow-500 text-white rounded-full">
        <Crown className="h-4 w-4" />
      </div>
    )
  } else if (rank === 2) {
    return (
      <div className="flex items-center justify-center w-8 h-8 bg-gray-400 text-white rounded-full">
        <Medal className="h-4 w-4" />
      </div>
    )
  } else if (rank === 3) {
    return (
      <div className="flex items-center justify-center w-8 h-8 bg-amber-600 text-white rounded-full">
        <Award className="h-4 w-4" />
      </div>
    )
  } else {
    return (
      <div className="flex items-center justify-center w-8 h-8 bg-gray-200 text-gray-700 rounded-full font-semibold">
        {rank}
      </div>
    )
  }
}

export function LeaderboardClient() {
  const [activeTab, setActiveTab] = useState("judge")
  const [isLoading, setIsLoading] = useState(true)

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <PageTransition>
      <div className="container mx-auto p-6 space-y-6" role="main" aria-label="Leaderboard page">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Trophy className="h-8 w-8 text-yellow-600" />
            <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
          </div>
          <p className="text-muted-foreground">
            Top 10 submissions ranked by judge scores and student votes. Winners are highlighted with special badges.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Crown className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-sm text-muted-foreground">Winners</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="text-2xl font-bold">9.2</p>
                  <p className="text-sm text-muted-foreground">Top Judge Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <ThumbsUp className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-sm text-muted-foreground">Most Votes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="text-2xl font-bold">25</p>
                  <p className="text-sm text-muted-foreground">Total Teams</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="judge" className="flex items-center space-x-2">
              <Star className="h-4 w-4" />
              <span>Judge Scores</span>
            </TabsTrigger>
            <TabsTrigger value="student" className="flex items-center space-x-2">
              <ThumbsUp className="h-4 w-4" />
              <span>Student Votes</span>
            </TabsTrigger>
          </TabsList>

          {/* Judge Scores Tab */}
          <TabsContent value="judge" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-600" />
                  <span>Top 10 by Judge Scores</span>
                </CardTitle>
                <CardDescription>
                  Submissions ranked by expert judge evaluations across innovation, technical implementation, and market potential.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <LeaderboardSkeleton />
                ) : (
                  <StaggerContainer className="space-y-4">
                    {mockJudgeScores.map((submission) => (
                      <StaggerItem key={submission.id}>
                        <HoverCard className="w-full">
                          <Card className={`transition-all duration-300 ${submission.rank <= 3 ? 'ring-2 ring-yellow-500 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-950/20 dark:to-amber-950/20' : ''}`}>
                            <CardContent className="p-6">
                              <div className="flex items-center space-x-4">
                                {/* Rank Badge */}
                                <div className="flex-shrink-0">
                                  {getRankBadge(submission.rank)}
                                </div>

                                {/* Submission Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1 min-w-0">
                                      <h3 className="text-lg font-semibold truncate">{submission.title}</h3>
                                      <div className="flex items-center space-x-2 mt-1">
                                        <Users className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">
                                          {submission.team.join(", ")}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-2 ml-4">
                                      {getTrendIcon(submission.trend)}
                                      <div className="text-right">
                                        <p className="text-2xl font-bold text-yellow-600">
                                          {submission.score}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                          /{submission.maxScore}
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Track and Tags */}
                                  <div className="flex items-center space-x-2 mt-3">
                                    {(() => {
                                      const IconComponent = getTrackIcon(submission.track)
                                      return <IconComponent className={`h-4 w-4 ${getTrackColor(submission.track)}`} />
                                    })()}
                                    <Badge variant="outline" className="text-xs">
                                      {submission.track.replace("-", " ")}
                                    </Badge>
                                    {submission.tags.slice(0, 2).map((tag) => (
                                      <Badge key={tag} variant="secondary" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                    {submission.tags.length > 2 && (
                                      <Badge variant="secondary" className="text-xs">
                                        +{submission.tags.length - 2} more
                                      </Badge>
                                    )}
                                  </div>
                                </div>

                                {/* Action Button */}
                                <div className="flex-shrink-0">
                                  <Button variant="outline" size="sm">
                                    <Eye className="h-4 w-4 mr-2" />
                                    View
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </HoverCard>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Student Votes Tab */}
          <TabsContent value="student" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ThumbsUp className="h-5 w-5 text-blue-600" />
                  <span>Top 10 by Student Votes</span>
                </CardTitle>
                <CardDescription>
                  Submissions ranked by peer votes from fellow hackathon participants.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <LeaderboardSkeleton />
                ) : (
                  <StaggerContainer className="space-y-4">
                    {mockStudentVotes.map((submission) => (
                      <StaggerItem key={submission.id}>
                        <HoverCard className="w-full">
                          <Card className={`transition-all duration-300 ${submission.rank <= 3 ? 'ring-2 ring-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20' : ''}`}>
                            <CardContent className="p-6">
                              <div className="flex items-center space-x-4">
                                {/* Rank Badge */}
                                <div className="flex-shrink-0">
                                  {getRankBadge(submission.rank)}
                                </div>

                                {/* Submission Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1 min-w-0">
                                      <h3 className="text-lg font-semibold truncate">{submission.title}</h3>
                                      <div className="flex items-center space-x-2 mt-1">
                                        <Users className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">
                                          {submission.team.join(", ")}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-2 ml-4">
                                      {getTrendIcon(submission.trend)}
                                      <div className="text-right">
                                        <p className="text-2xl font-bold text-blue-600">
                                          {submission.votes}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                          votes
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Track and Tags */}
                                  <div className="flex items-center space-x-2 mt-3">
                                    {(() => {
                                      const IconComponent = getTrackIcon(submission.track)
                                      return <IconComponent className={`h-4 w-4 ${getTrackColor(submission.track)}`} />
                                    })()}
                                    <Badge variant="outline" className="text-xs">
                                      {submission.track.replace("-", " ")}
                                    </Badge>
                                    {submission.tags.slice(0, 2).map((tag) => (
                                      <Badge key={tag} variant="secondary" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                    {submission.tags.length > 2 && (
                                      <Badge variant="secondary" className="text-xs">
                                        +{submission.tags.length - 2} more
                                      </Badge>
                                    )}
                                  </div>
                                </div>

                                {/* Action Button */}
                                <div className="flex-shrink-0">
                                  <Button variant="outline" size="sm">
                                    <Eye className="h-4 w-4 mr-2" />
                                    View
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </HoverCard>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageTransition>
  )
}
