"use client"

import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { 
  Search, 
  Filter, 
  Eye, 
  Users, 
  Star, 
  ThumbsUp,
  Lightbulb,
  Code,
  TrendingUp,
  Calendar,
  ArrowRight,
  Grid3X3,
  List
} from "lucide-react"
import { toast } from "sonner"
import { SubmissionsGridSkeleton, SubmissionTableSkeleton } from "@/components/submission-skeleton"
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/page-transition"
import { HoverCard } from "@/components/ui/animated-card"

// Mock submissions data
const mockSubmissions = [
  {
    id: 1,
    title: "EcoTech - Smart Waste Management",
    description: "AI-powered waste sorting system that automatically categorizes and processes recyclables",
    track: "prototype",
    team: ["Sarah Mwangi", "John Doe", "Alice Smith"],
    votes: 45,
    judgeScore: 8.5,
    status: "Under Review",
    submittedAt: "2024-01-15",
    tags: ["AI", "Sustainability", "IoT"]
  },
  {
    id: 2,
    title: "HealthAI - Disease Prediction",
    description: "Machine learning platform for early disease detection using medical imaging",
    track: "market-ready",
    team: ["David Kim", "Maria Garcia"],
    votes: 32,
    judgeScore: 7.8,
    status: "Approved",
    submittedAt: "2024-01-14",
    tags: ["Healthcare", "ML", "Medical"]
  },
  {
    id: 3,
    title: "EduTech - Learning Platform",
    description: "Personalized learning platform with adaptive curriculum and real-time progress tracking",
    track: "ideation",
    team: ["Alex Johnson", "Emma Wilson", "Tom Brown"],
    votes: 18,
    judgeScore: 0,
    status: "Pending",
    submittedAt: "2024-01-13",
    tags: ["Education", "AI", "Personalization"]
  },
  {
    id: 4,
    title: "FinTech - Budget Tracker",
    description: "Smart budget tracking app with expense categorization and financial insights",
    track: "prototype",
    team: ["Lisa Chen", "Mike Davis"],
    votes: 28,
    judgeScore: 6.9,
    status: "Under Review",
    submittedAt: "2024-01-12",
    tags: ["Finance", "Mobile", "Analytics"]
  },
  {
    id: 5,
    title: "GreenEnergy - Solar Panel Optimizer",
    description: "IoT system for optimizing solar panel efficiency based on weather and usage patterns",
    track: "market-ready",
    team: ["Rachel Green", "Chandler Bing", "Joey Tribbiani"],
    votes: 67,
    judgeScore: 9.2,
    status: "Approved",
    submittedAt: "2024-01-11",
    tags: ["Energy", "IoT", "Sustainability"]
  },
  {
    id: 6,
    title: "SmartCity - Traffic Management",
    description: "Real-time traffic monitoring and optimization system for urban areas",
    track: "ideation",
    team: ["Monica Geller", "Ross Geller"],
    votes: 12,
    judgeScore: 0,
    status: "Pending",
    submittedAt: "2024-01-10",
    tags: ["Smart City", "IoT", "Traffic"]
  }
]

const trackOptions = [
  { value: "all", label: "All Tracks", icon: Grid3X3 },
  { value: "ideation", label: "Ideation", icon: Lightbulb, color: "text-blue-600" },
  { value: "prototype", label: "Prototype", icon: Code, color: "text-green-600" },
  { value: "market-ready", label: "Market-Ready", icon: TrendingUp, color: "text-purple-600" }
]

const getTrackIcon = (track: string) => {
  const trackOption = trackOptions.find(t => t.value === track)
  return trackOption?.icon || Grid3X3
}

const getTrackColor = (track: string) => {
  const trackOption = trackOptions.find(t => t.value === track)
  return trackOption?.color || "text-gray-600"
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Approved":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Approved</Badge>
    case "Under Review":
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Under Review</Badge>
    case "Pending":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export function SubmissionsClient() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTrack, setSelectedTrack] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isLoading, setIsLoading] = useState(true)
  const [userVotes, setUserVotes] = useState<Record<number, "upvote" | "downvote" | null>>({})

  // Filter submissions based on search and track
  const filteredSubmissions = useMemo(() => {
    return mockSubmissions.filter(submission => {
      const matchesSearch = submission.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           submission.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           submission.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const matchesTrack = selectedTrack === "all" || submission.track === selectedTrack
      
      return matchesSearch && matchesTrack
    })
  }, [searchQuery, selectedTrack])

  const handleViewDetails = (submissionId: number) => {
    // Navigate to submission details page
    window.location.href = `/submissions/${submissionId}`
  }

  const handleVote = async (submissionId: number, voteType: "upvote" | "downvote") => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const currentVote = userVotes[submissionId]
      if (currentVote === voteType) {
        // Remove vote
        setUserVotes(prev => ({ ...prev, [submissionId]: null }))
        toast.success("Vote removed successfully")
      } else {
        // Add/change vote
        setUserVotes(prev => ({ ...prev, [submissionId]: voteType }))
        toast.success(`Vote ${voteType === "upvote" ? "added" : "removed"} successfully`)
      }
    } catch (error) {
      toast.error("Failed to update vote. Please try again.")
    }
  }

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <PageTransition>
      <div className="container mx-auto p-6 space-y-6" role="main" aria-label="Submissions page">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">My Submissions</h1>
          <p className="text-muted-foreground">
            View and manage all your hackathon project submissions
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search submissions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Track Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Filter className="h-4 w-4" />
                  <span>
                    {trackOptions.find(t => t.value === selectedTrack)?.label || "All Tracks"}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Filter by Track</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {trackOptions.map((track) => (
                  <DropdownMenuItem
                    key={track.value}
                    onClick={() => setSelectedTrack(track.value)}
                    className="flex items-center space-x-2"
                  >
                    <track.icon className={`h-4 w-4 ${track.color}`} />
                    <span>{track.label}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredSubmissions.length} submission{filteredSubmissions.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Submissions Grid/List */}
        {isLoading ? (
          viewMode === "grid" ? (
            <SubmissionsGridSkeleton />
          ) : (
            <SubmissionTableSkeleton />
          )
        ) : filteredSubmissions.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">No submissions found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            </div>
          </Card>
        ) : (
          <StaggerContainer className={
            viewMode === "grid" 
              ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" 
              : "space-y-4"
          }>
            {filteredSubmissions.map((submission) => (
              <StaggerItem key={submission.id}>
                <HoverCard 
                  className="h-full"
                  aria-label={`Submission: ${submission.title}`}
                >
                  <Card className="h-full">
                    <CardHeader className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg line-clamp-2">{submission.title}</CardTitle>
                          <CardDescription className="line-clamp-2 mt-2">
                            {submission.description}
                          </CardDescription>
                        </div>
                        {getStatusBadge(submission.status)}
                      </div>
                      
                      {/* Track Badge */}
                      <div className="flex items-center space-x-2">
                        {(() => {
                          const IconComponent = getTrackIcon(submission.track)
                          return <IconComponent className={`h-4 w-4 ${getTrackColor(submission.track)}`} />
                        })()}
                        <Badge variant="outline" className="text-xs">
                          {trackOptions.find(t => t.value === submission.track)?.label}
                        </Badge>
                      </div>

                      {/* Team Members */}
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <div className="flex -space-x-2">
                          {submission.team.slice(0, 3).map((member, index) => (
                            <Avatar key={index} className="h-6 w-6 border-2 border-background">
                              <AvatarFallback className="text-xs">
                                {member.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                          {submission.team.length > 3 && (
                            <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">
                              +{submission.team.length - 3}
                            </div>
                          )}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {submission.team.length} member{submission.team.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                          <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium">{submission.votes}</p>
                            <p className="text-xs text-muted-foreground">Votes</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Star className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium">
                              {submission.judgeScore > 0 ? `${submission.judgeScore}/10` : "Pending"}
                            </p>
                            <p className="text-xs text-muted-foreground">Judge Score</p>
                          </div>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {submission.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {submission.tags.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{submission.tags.length - 3} more
                          </Badge>
                        )}
                      </div>

                      {/* Submission Date */}
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Submitted {new Date(submission.submittedAt).toLocaleDateString()}</span>
                      </div>

                      {/* Voting and Action Buttons */}
                      <div className="flex items-center space-x-2">
                        <Button
                          variant={userVotes[submission.id] === "upvote" ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleVote(submission.id, "upvote")}
                          className="flex-1"
                        >
                          <ThumbsUp className="mr-2 h-4 w-4" />
                          Vote
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewDetails(submission.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </PageTransition>
  )
}
