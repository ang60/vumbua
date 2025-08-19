"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
  Star, 
  ThumbsUp,
  Lightbulb,
  Code,
  TrendingUp,
  Calendar,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Grid3X3,
  List,
  Award
} from "lucide-react"

// Mock submissions data for judging
const mockSubmissions = [
  {
    id: 1,
    title: "EcoTech - Smart Waste Management",
    track: "prototype",
    votes: 45,
    status: "Pending Review",
    submittedAt: "2024-01-15T10:30:00Z",
    team: ["Sarah Mwangi", "John Doe", "Alice Smith"],
    tags: ["AI", "Sustainability", "IoT"]
  },
  {
    id: 2,
    title: "HealthAI - Disease Prediction",
    track: "market-ready",
    votes: 32,
    status: "Under Review",
    submittedAt: "2024-01-14T14:20:00Z",
    team: ["David Kim", "Maria Garcia"],
    tags: ["Healthcare", "ML", "Medical"]
  },
  {
    id: 3,
    title: "EduTech - Learning Platform",
    track: "ideation",
    votes: 18,
    status: "Pending Review",
    submittedAt: "2024-01-13T09:15:00Z",
    team: ["Alex Johnson", "Emma Wilson", "Tom Brown"],
    tags: ["Education", "AI", "Personalization"]
  },
  {
    id: 4,
    title: "FinTech - Budget Tracker",
    track: "prototype",
    votes: 28,
    status: "Pending Review",
    submittedAt: "2024-01-12T16:45:00Z",
    team: ["Lisa Chen", "Mike Davis"],
    tags: ["Finance", "Mobile", "Analytics"]
  },
  {
    id: 5,
    title: "GreenEnergy - Solar Panel Optimizer",
    track: "market-ready",
    votes: 67,
    status: "Under Review",
    submittedAt: "2024-01-11T11:30:00Z",
    team: ["Rachel Green", "Chandler Bing", "Joey Tribbiani"],
    tags: ["Energy", "IoT", "Sustainability"]
  },
  {
    id: 6,
    title: "SmartCity - Traffic Management",
    track: "ideation",
    votes: 12,
    status: "Pending Review",
    submittedAt: "2024-01-10T13:20:00Z",
    team: ["Monica Geller", "Ross Geller"],
    tags: ["Smart City", "IoT", "Traffic"]
  },
  {
    id: 7,
    title: "AgriTech - Crop Monitoring System",
    track: "prototype",
    votes: 34,
    status: "Pending Review",
    submittedAt: "2024-01-09T08:45:00Z",
    team: ["Peter Parker", "Mary Jane"],
    tags: ["Agriculture", "IoT", "Analytics"]
  },
  {
    id: 8,
    title: "MedTech - Patient Care Platform",
    track: "market-ready",
    votes: 41,
    status: "Under Review",
    submittedAt: "2024-01-08T15:10:00Z",
    team: ["Dr. Strange", "Wong"],
    tags: ["Healthcare", "Mobile", "Patient Care"]
  }
]

const trackOptions = [
  { value: "all", label: "All Tracks", icon: Grid3X3 },
  { value: "ideation", label: "Ideation", icon: Lightbulb, color: "text-blue-600" },
  { value: "prototype", label: "Prototype", icon: Code, color: "text-green-600" },
  { value: "market-ready", label: "Market-Ready", icon: TrendingUp, color: "text-purple-600" }
]

const statusOptions = [
  { value: "all", label: "All Status", icon: Grid3X3 },
  { value: "Pending Review", label: "Pending Review", icon: Clock, color: "text-yellow-600" },
  { value: "Under Review", label: "Under Review", icon: AlertCircle, color: "text-blue-600" },
  { value: "Reviewed", label: "Reviewed", icon: CheckCircle, color: "text-green-600" }
]

const getTrackIcon = (track: string) => {
  const trackOption = trackOptions.find(t => t.value === track)
  return trackOption?.icon || Grid3X3
}

const getTrackColor = (track: string) => {
  const trackOption = trackOptions.find(t => t.value === track)
  return trackOption?.color || "text-gray-600"
}

const getStatusIcon = (status: string) => {
  const statusOption = statusOptions.find(s => s.value === status)
  return statusOption?.icon || Clock
}

const getStatusColor = (status: string) => {
  const statusOption = statusOptions.find(s => s.value === status)
  return statusOption?.color || "text-gray-600"
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Reviewed":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Reviewed</Badge>
    case "Under Review":
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Under Review</Badge>
    case "Pending Review":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending Review</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export default function JudgingDashboardPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTrack, setSelectedTrack] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [viewMode, setViewMode] = useState<"table" | "grid">("table")

  // Filter submissions based on search, track, and status
  const filteredSubmissions = useMemo(() => {
    return mockSubmissions.filter(submission => {
      const matchesSearch = submission.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           submission.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const matchesTrack = selectedTrack === "all" || submission.track === selectedTrack
      const matchesStatus = selectedStatus === "all" || submission.status === selectedStatus
      
      return matchesSearch && matchesTrack && matchesStatus
    })
  }, [searchQuery, selectedTrack, selectedStatus])

  const handleViewSubmission = (submissionId: number) => {
    window.location.href = `/judging/${submissionId}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getPriorityColor = (submissionDate: string) => {
    const daysSinceSubmission = (Date.now() - new Date(submissionDate).getTime()) / (1000 * 60 * 60 * 24)
    if (daysSinceSubmission > 3) return "text-red-600"
    if (daysSinceSubmission > 1) return "text-orange-600"
    return "text-green-600"
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Award className="h-8 w-8 text-purple-600" />
          <h1 className="text-3xl font-bold tracking-tight">Judging Dashboard</h1>
        </div>
        <p className="text-muted-foreground">
          Review and score hackathon submissions. {filteredSubmissions.length} submission{filteredSubmissions.length !== 1 ? 's' : ''} to review.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">{mockSubmissions.filter(s => s.status === "Pending Review").length}</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{mockSubmissions.filter(s => s.status === "Under Review").length}</p>
                <p className="text-sm text-muted-foreground">Under Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{mockSubmissions.filter(s => s.status === "Reviewed").length}</p>
                <p className="text-sm text-muted-foreground">Reviewed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{mockSubmissions.length}</p>
                <p className="text-sm text-muted-foreground">Total Submissions</p>
              </div>
            </div>
          </CardContent>
        </Card>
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

          {/* Status Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>
                  {statusOptions.find(s => s.value === selectedStatus)?.label || "All Status"}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {statusOptions.map((status) => (
                <DropdownMenuItem
                  key={status.value}
                  onClick={() => setSelectedStatus(status.value)}
                  className="flex items-center space-x-2"
                >
                  <status.icon className={`h-4 w-4 ${status.color}`} />
                  <span>{status.label}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("table")}
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredSubmissions.length} submission{filteredSubmissions.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Submissions Table/Grid */}
      {filteredSubmissions.length === 0 ? (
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
      ) : viewMode === "table" ? (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Submission</TableHead>
                <TableHead>Track</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Votes</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubmissions.map((submission) => (
                <TableRow key={submission.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div className="space-y-1">
                      <p className="font-medium">{submission.title}</p>
                      <div className="flex flex-wrap gap-1">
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
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {(() => {
                        const IconComponent = getTrackIcon(submission.track)
                        return <IconComponent className={`h-4 w-4 ${getTrackColor(submission.track)}`} />
                      })()}
                      <span className="text-sm">
                        {trackOptions.find(t => t.value === submission.track)?.label}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(submission.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{submission.votes}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">
                      {formatDate(submission.submittedAt)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={`text-sm font-medium ${getPriorityColor(submission.submittedAt)}`}>
                      {(() => {
                        const daysSinceSubmission = (Date.now() - new Date(submission.submittedAt).getTime()) / (1000 * 60 * 60 * 24)
                        if (daysSinceSubmission > 3) return "High"
                        if (daysSinceSubmission > 1) return "Medium"
                        return "Low"
                      })()}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewSubmission(submission.id)}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Review
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSubmissions.map((submission) => (
            <Card key={submission.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-2">{submission.title}</CardTitle>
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
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{formatDate(submission.submittedAt)}</p>
                      <p className="text-xs text-muted-foreground">Submitted</p>
                    </div>
                  </div>
                </div>

                {/* Priority */}
                <div className={`text-sm font-medium ${getPriorityColor(submission.submittedAt)}`}>
                  Priority: {(() => {
                    const daysSinceSubmission = (Date.now() - new Date(submission.submittedAt).getTime()) / (1000 * 60 * 60 * 24)
                    if (daysSinceSubmission > 3) return "High"
                    if (daysSinceSubmission > 1) return "Medium"
                    return "Low"
                  })()}
                </div>

                {/* Action Button */}
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => handleViewSubmission(submission.id)}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  Review Submission
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
