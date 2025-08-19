"use client"

import { useState } from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  SortingState,
  getFilteredRowModel,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Search, 
  Eye, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  FileText,
  Users,
  Calendar,
  Lightbulb,
  Code,
  TrendingUp,
  Clock,
  Flag
} from "lucide-react"
import { toast } from "sonner"

// Mock submission data for moderation
const mockSubmissions = [
  {
    id: 1,
    title: "EcoTech - Smart Waste Management",
    team: ["Sarah Mwangi", "John Doe", "Alice Smith"],
    track: "prototype",
    status: "pending",
    submittedAt: "2024-01-15T10:30:00Z",
    votes: 45,
    reportCount: 0,
    description: "AI-powered waste sorting system that automatically categorizes and processes recyclables.",
    tags: ["AI", "Sustainability", "IoT"]
  },
  {
    id: 2,
    title: "HealthAI - Disease Prediction",
    team: ["David Kim", "Maria Garcia"],
    track: "market-ready",
    status: "pending",
    submittedAt: "2024-01-14T14:20:00Z",
    votes: 32,
    reportCount: 1,
    description: "Machine learning system for early disease detection and prediction.",
    tags: ["Healthcare", "ML", "Medical"]
  },
  {
    id: 3,
    title: "Inappropriate Content Test",
    team: ["Test User"],
    track: "ideation",
    status: "flagged",
    submittedAt: "2024-01-13T09:15:00Z",
    votes: 5,
    reportCount: 3,
    description: "This submission has been flagged for inappropriate content.",
    tags: ["Test", "Flagged"]
  },
  {
    id: 4,
    title: "FinTech - Budget Tracker",
    team: ["Lisa Chen", "Mike Davis"],
    track: "prototype",
    status: "approved",
    submittedAt: "2024-01-12T16:45:00Z",
    votes: 28,
    reportCount: 0,
    description: "Personal finance management app with AI-powered insights.",
    tags: ["Finance", "Mobile", "Analytics"]
  },
  {
    id: 5,
    title: "GreenEnergy - Solar Panel Optimizer",
    team: ["Rachel Green", "Chandler Bing", "Joey Tribbiani"],
    track: "market-ready",
    status: "rejected",
    submittedAt: "2024-01-11T11:30:00Z",
    votes: 67,
    reportCount: 0,
    description: "Solar panel optimization system using IoT and machine learning.",
    tags: ["Energy", "IoT", "Sustainability"]
  }
]

const statusOptions = [
  { value: "all", label: "All Status" },
  { value: "pending", label: "Pending Review", color: "bg-yellow-100 text-yellow-800" },
  { value: "flagged", label: "Flagged", color: "bg-red-100 text-red-800" },
  { value: "approved", label: "Approved", color: "bg-green-100 text-green-800" },
  { value: "rejected", label: "Rejected", color: "bg-gray-100 text-gray-800" }
]

const trackOptions = [
  { value: "all", label: "All Tracks" },
  { value: "ideation", label: "Ideation", icon: Lightbulb, color: "text-blue-600" },
  { value: "prototype", label: "Prototype", icon: Code, color: "text-green-600" },
  { value: "market-ready", label: "Market-Ready", icon: TrendingUp, color: "text-purple-600" }
]

interface Submission {
  id: number
  title: string
  team: string[]
  track: string
  status: string
  submittedAt: string
  votes: number
  reportCount: number
  description: string
  tags: string[]
}

export function SubmissionModeration() {
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [submissions, setSubmissions] = useState<Submission[]>(mockSubmissions)
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedTrack, setSelectedTrack] = useState("all")
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false)
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)
  const [reviewComment, setReviewComment] = useState("")

  const getStatusBadge = (status: string) => {
    const statusOption = statusOptions.find(s => s.value === status)
    if (!statusOption || statusOption.value === "all") return null
    
    return (
      <Badge className={statusOption.color}>
        {statusOption.label}
      </Badge>
    )
  }

  const getTrackIcon = (track: string) => {
    const trackOption = trackOptions.find(t => t.value === track)
    return trackOption?.icon || Lightbulb
  }

  const getTrackColor = (track: string) => {
    const trackOption = trackOptions.find(t => t.value === track)
    return trackOption?.color || "text-gray-600"
  }

  const columns: ColumnDef<Submission>[] = [
    {
      accessorKey: "title",
      header: "Submission",
      cell: ({ row }) => {
        const submission = row.original
        return (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="font-medium">{submission.title}</div>
              {submission.reportCount > 0 && (
                <Badge variant="destructive" className="text-xs">
                  <Flag className="h-3 w-3 mr-1" />
                  {submission.reportCount}
                </Badge>
              )}
            </div>
            <div className="text-sm text-muted-foreground max-w-xs truncate">
              {submission.description}
            </div>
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
        )
      },
    },
    {
      accessorKey: "team",
      header: "Team",
      cell: ({ row }) => {
        const team = row.getValue("team") as string[]
        return (
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div className="text-sm">
              {team.slice(0, 2).join(", ")}
              {team.length > 2 && ` +${team.length - 2} more`}
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "track",
      header: "Track",
      cell: ({ row }) => {
        const track = row.getValue("track") as string
        const IconComponent = getTrackIcon(track)
        return (
          <div className="flex items-center space-x-2">
            <IconComponent className={`h-4 w-4 ${getTrackColor(track)}`} />
            <span className="text-sm">
              {trackOptions.find(t => t.value === track)?.label}
            </span>
          </div>
        )
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return getStatusBadge(status)
      },
    },
    {
      accessorKey: "votes",
      header: "Votes",
      cell: ({ row }) => {
        const votes = row.getValue("votes") as number
        return (
          <div className="text-sm font-medium">
            {votes}
          </div>
        )
      },
    },
    {
      accessorKey: "submittedAt",
      header: "Submitted",
      cell: ({ row }) => {
        const date = new Date(row.getValue("submittedAt"))
        return (
          <div className="text-sm text-muted-foreground">
            {date.toLocaleDateString()}
          </div>
        )
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const submission = row.original
        return (
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleReviewSubmission(submission)}
            >
              <Eye className="h-4 w-4" />
              Review
            </Button>
            {submission.status === "pending" && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickApprove(submission)}
                  className="text-green-600 hover:text-green-700"
                >
                  <CheckCircle className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickReject(submission)}
                  className="text-red-600 hover:text-red-700"
                >
                  <XCircle className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        )
      },
    },
  ]

  // Filter submissions based on status and track
  const filteredSubmissions = submissions.filter(submission => {
    const matchesStatus = selectedStatus === "all" || submission.status === selectedStatus
    const matchesTrack = selectedTrack === "all" || submission.track === selectedTrack
    return matchesStatus && matchesTrack
  })

  const table = useReactTable({
    data: filteredSubmissions,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      globalFilter,
    },
  })

  const handleReviewSubmission = (submission: Submission) => {
    setSelectedSubmission(submission)
    setIsReviewDialogOpen(true)
  }

  const handleQuickApprove = (submission: Submission) => {
    setSubmissions(submissions.map(s => 
      s.id === submission.id ? { ...s, status: "approved" } : s
    ))
    toast.success("Submission approved")
  }

  const handleQuickReject = (submission: Submission) => {
    setSubmissions(submissions.map(s => 
      s.id === submission.id ? { ...s, status: "rejected" } : s
    ))
    toast.success("Submission rejected")
  }

  const handleReviewAction = (action: "approve" | "reject") => {
    if (!selectedSubmission) return

    setSubmissions(submissions.map(s => 
      s.id === selectedSubmission.id ? { ...s, status: action === "approve" ? "approved" : "rejected" } : s
    ))
    setIsReviewDialogOpen(false)
    setSelectedSubmission(null)
    setReviewComment("")
    toast.success(`Submission ${action}d`)
  }

  const getStatusStats = () => {
    const stats = {
      pending: submissions.filter(s => s.status === "pending").length,
      flagged: submissions.filter(s => s.status === "flagged").length,
      approved: submissions.filter(s => s.status === "approved").length,
      rejected: submissions.filter(s => s.status === "rejected").length
    }
    return stats
  }

  const stats = getStatusStats()

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">{stats.pending}</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{stats.flagged}</p>
                <p className="text-sm text-muted-foreground">Flagged</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{stats.approved}</p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-5 w-5 text-gray-600" />
              <div>
                <p className="text-2xl font-bold">{stats.rejected}</p>
                <p className="text-sm text-muted-foreground">Rejected</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Submission Moderation</span>
          </CardTitle>
          <CardDescription>
            Review and moderate submissions. Approve or reject based on content guidelines.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search submissions..."
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  className="max-w-sm"
                />
              </div>
              
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedTrack} onValueChange={setSelectedTrack}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {trackOptions.map((track) => (
                    <SelectItem key={track.value} value={track.value}>
                      {track.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <TableHead key={header.id}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>
                <TableBody>
                  {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map((row) => (
                      <TableRow key={row.id}>
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={columns.length} className="h-24 text-center">
                        No submissions found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Review Dialog */}
      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Submission</DialogTitle>
            <DialogDescription>
              Review the submission details and make a decision.
            </DialogDescription>
          </DialogHeader>
          {selectedSubmission && (
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Title</Label>
                  <p className="text-lg font-semibold">{selectedSubmission.title}</p>
                </div>
                
                <div>
                  <Label className="text-sm font-medium">Description</Label>
                  <p className="text-sm text-muted-foreground">{selectedSubmission.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Team</Label>
                    <p className="text-sm">{selectedSubmission.team.join(", ")}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Track</Label>
                    <p className="text-sm">{trackOptions.find(t => t.value === selectedSubmission.track)?.label}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Votes</Label>
                    <p className="text-sm">{selectedSubmission.votes}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Reports</Label>
                    <p className="text-sm">{selectedSubmission.reportCount}</p>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium">Tags</Label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedSubmission.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="review-comment">Review Comment (Optional)</Label>
                  <Textarea
                    id="review-comment"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Add a comment about your decision..."
                    rows={3}
                  />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReviewDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="outline" 
              onClick={() => handleReviewAction("reject")}
              className="text-red-600 hover:text-red-700"
            >
              <XCircle className="mr-2 h-4 w-4" />
              Reject
            </Button>
            <Button 
              onClick={() => handleReviewAction("approve")}
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
