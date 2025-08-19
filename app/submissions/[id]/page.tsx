"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowLeft,
  ThumbsUp,
  ThumbsDown,
  Star,
  Users,
  FileText,
  Link,
  Video,
  Github,
  Edit,
  Award,
  MessageSquare,
  Calendar,
  Clock,
  ExternalLink,
  Download,
  Lightbulb,
  Code,
  TrendingUp
} from "lucide-react"
import { toast } from "sonner"

// Mock submission data
const mockSubmission = {
  id: 1,
  title: "EcoTech - Smart Waste Management",
  description: "AI-powered waste sorting system that automatically categorizes and processes recyclables. Our solution uses computer vision and machine learning algorithms to identify different types of waste materials and sort them into appropriate bins for recycling, composting, or landfill disposal. The system includes a mobile app for users to track their waste reduction progress and earn rewards for sustainable practices.",
  longDescription: `Our innovative waste management solution addresses the critical challenge of proper waste segregation, which is essential for effective recycling and environmental conservation.

## Problem Statement
Current waste management systems rely heavily on manual sorting, which is inefficient, error-prone, and costly. Many recyclable materials end up in landfills due to improper sorting, leading to environmental degradation and missed opportunities for resource recovery.

## Solution Overview
EcoTech combines cutting-edge AI technology with IoT sensors to create an intelligent waste sorting system that:

- **Automatically identifies** waste materials using computer vision
- **Categorizes items** into recyclable, compostable, and landfill categories
- **Provides real-time feedback** to users about their waste disposal choices
- **Tracks environmental impact** and generates sustainability reports
- **Integrates with existing** waste management infrastructure

## Technical Architecture
- **Frontend**: React Native mobile app with real-time notifications
- **Backend**: Node.js API with Express and MongoDB
- **AI Model**: Custom-trained CNN for waste classification
- **Hardware**: IoT sensors and cameras for waste detection
- **Cloud**: AWS for scalable infrastructure and data storage

## Impact & Benefits
- **90% accuracy** in waste classification
- **40% reduction** in landfill waste
- **25% increase** in recycling rates
- **Cost savings** of $50,000+ annually for municipalities
- **User engagement** through gamification and rewards

## Future Roadmap
- Integration with smart city infrastructure
- Expansion to commercial and industrial applications
- Development of waste analytics dashboard
- Partnership with recycling facilities for automated processing`,
  track: "prototype",
  team: [
    { name: "Sarah Mwangi", role: "Team Lead", avatar: "/avatars/sarah.jpg" },
    { name: "John Doe", role: "Backend Developer", avatar: "/avatars/john.jpg" },
    { name: "Alice Smith", role: "AI Engineer", avatar: "/avatars/alice.jpg" }
  ],
  votes: {
    upvotes: 45,
    downvotes: 3,
    userVote: "upvote" // "upvote", "downvote", or null
  },
  judgeScore: 8.5,
  maxScore: 10,
  status: "Under Review",
  submittedAt: "2024-01-15T10:30:00Z",
  tags: ["AI", "Sustainability", "IoT", "Machine Learning", "Environmental"],
  attachments: {
    pdf: { name: "EcoTech_Technical_Documentation.pdf", url: "#", size: "2.4 MB" },
    presentation: { name: "EcoTech_Presentation.pptx", url: "#", size: "15.2 MB" },
    figmaLink: "https://www.figma.com/file/abc123/ecotech-design",
    githubLink: "https://github.com/ecotech-team/smart-waste-management",
    videoUrl: "https://youtube.com/watch?v=ecotech-demo"
  },
  judgeFeedback: [
    {
      id: 1,
      judge: "Dr. Emily Chen",
      role: "AI Research Lead",
      avatar: "/avatars/emily.jpg",
      score: 9.0,
      feedback: "Excellent technical implementation with a clear understanding of the problem space. The AI model shows promising results and the integration approach is well thought out. Consider adding more real-world testing data to improve accuracy.",
      submittedAt: "2024-01-16T14:20:00Z"
    },
    {
      id: 2,
      judge: "Prof. Michael Rodriguez",
      role: "Environmental Science",
      avatar: "/avatars/michael.jpg",
      score: 8.0,
      feedback: "Strong environmental impact potential. The solution addresses a real-world problem effectively. Would like to see more details on scalability and cost-effectiveness for widespread adoption.",
      submittedAt: "2024-01-16T16:45:00Z"
    }
  ],
  isOwner: true,
  isJudge: false
}

const trackOptions = [
  { value: "ideation", label: "Ideation", icon: Lightbulb, color: "text-blue-600" },
  { value: "prototype", label: "Prototype", icon: Code, color: "text-green-600" },
  { value: "market-ready", label: "Market-Ready", icon: TrendingUp, color: "text-purple-600" }
]

const getTrackIcon = (track: string) => {
  const trackOption = trackOptions.find(t => t.value === track)
  return trackOption?.icon || Lightbulb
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

export default function SubmissionDetailPage() {
  const params = useParams()
  const [userVote, setUserVote] = useState(mockSubmission.votes.userVote)
  const [voteCounts, setVoteCounts] = useState(mockSubmission.votes)

  const handleVote = async (voteType: "upvote" | "downvote") => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      if (userVote === voteType) {
        // Remove vote
        setUserVote(null)
        setVoteCounts(prev => ({
          ...prev,
          [voteType === "upvote" ? "upvotes" : "downvotes"]: prev[voteType === "upvote" ? "upvotes" : "downvotes"] - 1
        }))
        toast.success("Vote removed successfully")
      } else {
        // Add/change vote
        const newVoteCounts = { ...voteCounts }
        if (userVote) {
          // Remove previous vote
          newVoteCounts[userVote === "upvote" ? "upvotes" : "downvotes"] -= 1
        }
        // Add new vote
        newVoteCounts[voteType === "upvote" ? "upvotes" : "downvotes"] += 1
        setVoteCounts(newVoteCounts)
        setUserVote(voteType)
        toast.success(`Vote ${voteType === "upvote" ? "added" : "removed"} successfully`)
      }
    } catch (error) {
      toast.error("Failed to update vote. Please try again.")
    }
  }

  const handleEdit = () => {
    console.log("Edit submission:", params.id)
    // Navigate to edit page
  }

  const handleScore = () => {
    console.log("Score submission:", params.id)
    // Open scoring modal
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <Button variant="ghost" className="p-0 h-auto" onClick={() => window.history.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Submissions
        </Button>
        
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center space-x-3">
              <h1 className="text-3xl font-bold tracking-tight">{mockSubmission.title}</h1>
              {getStatusBadge(mockSubmission.status)}
            </div>
            <p className="text-muted-foreground max-w-3xl">
              {mockSubmission.description}
            </p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Submitted {formatDate(mockSubmission.submittedAt)}</span>
              </div>
              <div className="flex items-center space-x-1">
                {(() => {
                  const IconComponent = getTrackIcon(mockSubmission.track)
                  return <IconComponent className={`h-4 w-4 ${getTrackColor(mockSubmission.track)}`} />
                })()}
                <span>{trackOptions.find(t => t.value === mockSubmission.track)?.label}</span>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            {mockSubmission.isOwner && (
              <Button variant="outline" onClick={handleEdit}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            )}
            {mockSubmission.isJudge && (
              <Button onClick={handleScore}>
                <Award className="mr-2 h-4 w-4" />
                Score
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Voting Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Button
                  variant={userVote === "upvote" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleVote("upvote")}
                >
                  <ThumbsUp className="h-4 w-4" />
                  {voteCounts.upvotes}
                </Button>
                <Button
                  variant={userVote === "downvote" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleVote("downvote")}
                >
                  <ThumbsDown className="h-4 w-4" />
                  {voteCounts.downvotes}
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                {voteCounts.upvotes + voteCounts.downvotes} total votes
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-yellow-500" />
              <div>
                <div className="text-lg font-bold">{mockSubmission.judgeScore}/{mockSubmission.maxScore}</div>
                <div className="text-sm text-muted-foreground">Judge Score</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="attachments">Attachments</TabsTrigger>
          <TabsTrigger value="feedback">Judge Feedback</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Project Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <div className="whitespace-pre-wrap">{mockSubmission.longDescription}</div>
                  </div>
                </CardContent>
              </Card>

              {/* Tags */}
              <Card>
                <CardHeader>
                  <CardTitle>Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {mockSubmission.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Team Members */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>Team Members</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockSubmission.team.map((member, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Votes</span>
                      <span className="font-medium">{voteCounts.upvotes + voteCounts.downvotes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Judge Score</span>
                      <span className="font-medium">{mockSubmission.judgeScore}/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Feedback Count</span>
                      <span className="font-medium">{mockSubmission.judgeFeedback.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Attachments Tab */}
        <TabsContent value="attachments" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Files */}
            <Card>
              <CardHeader>
                <CardTitle>Files</CardTitle>
                <CardDescription>Download project documentation and presentations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockSubmission.attachments.pdf && (
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-8 w-8 text-blue-500" />
                      <div>
                        <p className="font-medium">{mockSubmission.attachments.pdf.name}</p>
                        <p className="text-sm text-muted-foreground">{mockSubmission.attachments.pdf.size}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                
                {mockSubmission.attachments.presentation && (
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-8 w-8 text-orange-500" />
                      <div>
                        <p className="font-medium">{mockSubmission.attachments.presentation.name}</p>
                        <p className="text-sm text-muted-foreground">{mockSubmission.attachments.presentation.size}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Links */}
            <Card>
              <CardHeader>
                <CardTitle>Links</CardTitle>
                <CardDescription>External resources and demos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockSubmission.attachments.figmaLink && (
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <a href={mockSubmission.attachments.figmaLink} target="_blank" rel="noopener noreferrer">
                      <Link className="mr-2 h-4 w-4" />
                      Figma Design
                      <ExternalLink className="ml-auto h-4 w-4" />
                    </a>
                  </Button>
                )}
                
                {mockSubmission.attachments.githubLink && (
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <a href={mockSubmission.attachments.githubLink} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub Repository
                      <ExternalLink className="ml-auto h-4 w-4" />
                    </a>
                  </Button>
                )}
                
                {mockSubmission.attachments.videoUrl && (
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <a href={mockSubmission.attachments.videoUrl} target="_blank" rel="noopener noreferrer">
                      <Video className="mr-2 h-4 w-4" />
                      Demo Video
                      <ExternalLink className="ml-auto h-4 w-4" />
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Feedback Tab */}
        <TabsContent value="feedback" className="space-y-6">
          {mockSubmission.judgeFeedback.length > 0 ? (
            <div className="space-y-6">
              {mockSubmission.judgeFeedback.map((feedback) => (
                <Card key={feedback.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={feedback.avatar} alt={feedback.judge} />
                          <AvatarFallback>
                            {feedback.judge.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{feedback.judge}</p>
                          <p className="text-sm text-muted-foreground">{feedback.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="font-medium">{feedback.score}/10</span>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {formatDate(feedback.submittedAt)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      <p>{feedback.feedback}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <div className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                  <MessageSquare className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">No feedback yet</h3>
                  <p className="text-muted-foreground">
                    Judge feedback will appear here once the submission has been reviewed.
                  </p>
                </div>
              </div>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
