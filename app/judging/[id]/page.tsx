"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { ScoringRubricTable, type RubricCriterion } from "@/components/scoring-rubric-table"
import { 
  ArrowLeft,
  Star,
  Users,
  FileText,
  Link,
  Video,
  Github,
  Calendar,
  Clock,
  ExternalLink,
  Download,
  Lightbulb,
  Code,
  TrendingUp,
  Award,
  Save,
  Send,
  Eye,
  ThumbsUp,
  MessageSquare,
  AlertCircle,
  CheckCircle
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
    downvotes: 3
  },
  status: "Under Review",
  submittedAt: "2024-01-15T10:30:00Z",
  tags: ["AI", "Sustainability", "IoT", "Machine Learning", "Environmental"],
  attachments: {
    pdf: { name: "EcoTech_Technical_Documentation.pdf", url: "#", size: "2.4 MB" },
    presentation: { name: "EcoTech_Presentation.pptx", url: "#", size: "15.2 MB" },
    figmaLink: "https://www.figma.com/file/abc123/ecotech-design",
    githubLink: "https://github.com/ecotech-team/smart-waste-management",
    videoUrl: "https://youtube.com/watch?v=ecotech-demo"
  }
}

const trackOptions = [
  { value: "ideation", label: "Ideation", icon: Lightbulb, color: "text-blue-600" },
  { value: "prototype", label: "Prototype", icon: Code, color: "text-green-600" },
  { value: "market-ready", label: "Market-Ready", icon: TrendingUp, color: "text-purple-600" }
]

const rubricCriteria: RubricCriterion[] = [
  {
    id: "originality",
    name: "Originality & Innovation",
    description: "How unique and creative is the solution? Does it bring a fresh perspective to the problem?",
    maxScore: 10,
    weight: 20
  },
  {
    id: "feasibility",
    name: "Technical Feasibility",
    description: "Is the solution technically sound and implementable? Are the proposed technologies appropriate?",
    maxScore: 10,
    weight: 25
  },
  {
    id: "impact",
    name: "Impact & Value",
    description: "What is the potential impact on users and society? How valuable is the solution?",
    maxScore: 10,
    weight: 25
  },
  {
    id: "presentation",
    name: "Presentation & Communication",
    description: "How well is the solution presented? Is the documentation clear and comprehensive?",
    maxScore: 10,
    weight: 15
  },
  {
    id: "marketPotential",
    name: "Market Potential",
    description: "What is the commercial viability? Is there a clear market opportunity?",
    maxScore: 10,
    weight: 15
  }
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

export default function JudgingScoringPage() {
  const params = useParams()
  const [scores, setScores] = useState<Record<string, number>>({
    originality: 7,
    feasibility: 8,
    impact: 9,
    presentation: 8,
    marketPotential: 7
  })
  const [comments, setComments] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0)
  const maxTotalScore = rubricCriteria.reduce((sum, criterion) => sum + criterion.maxScore, 0)
  const averageScore = totalScore / rubricCriteria.length

  const handleScoreChange = (criterionId: string, score: number) => {
    setScores(prev => ({
      ...prev,
      [criterionId]: score
    }))
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success("Draft saved successfully!")
    } catch (error) {
      toast.error("Failed to save draft")
    } finally {
      setIsSaving(false)
    }
  }

  const handleSubmitScore = async () => {
    if (comments.trim().length < 10) {
      toast.error("Please provide detailed feedback (minimum 10 characters)")
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      toast.success("Score submitted successfully!")
      // Redirect back to judging dashboard
      setTimeout(() => {
        window.location.href = "/judging"
      }, 1000)
    } catch (error) {
      toast.error("Failed to submit score")
    } finally {
      setIsSubmitting(false)
    }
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
          Back to Judging Dashboard
        </Button>
        
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center space-x-3">
              <h1 className="text-3xl font-bold tracking-tight">Score Submission</h1>
              {getStatusBadge(mockSubmission.status)}
            </div>
            <p className="text-muted-foreground max-w-3xl">
              {mockSubmission.title}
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
          
                     {/* Score Summary */}
           <Card className="w-64">
             <CardContent className="p-4">
               <div className="space-y-3">
                 <div className="flex items-center justify-between">
                   <span className="text-sm font-medium">Total Score</span>
                   <span className="text-2xl font-bold">{totalScore}/{maxTotalScore}</span>
                 </div>
                 <div className="flex items-center justify-between">
                   <span className="text-sm text-muted-foreground">Weighted</span>
                   <span className="text-lg font-semibold">
                     {rubricCriteria.reduce((sum, criterion) => {
                       const score = scores[criterion.id] || 0
                       return sum + (score * criterion.weight / 100)
                     }, 0).toFixed(1)}
                   </span>
                 </div>
                 <div className="flex items-center space-x-1">
                   <Star className="h-4 w-4 text-yellow-500" />
                   <span className="text-sm text-muted-foreground">
                     {totalScore >= 40 ? "Excellent" : totalScore >= 30 ? "Good" : totalScore >= 20 ? "Fair" : "Needs Improvement"}
                   </span>
                 </div>
               </div>
             </CardContent>
           </Card>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="scoring" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="scoring">Scoring Form</TabsTrigger>
          <TabsTrigger value="submission">Submission Details</TabsTrigger>
        </TabsList>

        {/* Scoring Form Tab */}
        <TabsContent value="scoring" className="space-y-6">
          <ScoringRubricTable
            criteria={rubricCriteria}
            scores={scores}
            onScoreChange={handleScoreChange}
            showWeights={true}
            showTrends={true}
          />

          {/* Comments Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>Judge Feedback</span>
              </CardTitle>
              <CardDescription>
                Provide detailed feedback and comments about the submission. This will be shared with the team.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  placeholder="Provide detailed feedback about the submission, including strengths, areas for improvement, and suggestions..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="min-h-[200px]"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Minimum 10 characters required</span>
                  <span>{comments.length} characters</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Your score will be visible to the team once submitted
              </span>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={handleSaveDraft}
                disabled={isSaving}
              >
                {isSaving ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Draft
                  </>
                )}
              </Button>
              
              <Button
                onClick={handleSubmitScore}
                disabled={isSubmitting || comments.trim().length < 10}
              >
                {isSubmitting ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Submit Score
                  </>
                )}
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Submission Details Tab */}
        <TabsContent value="submission" className="space-y-6">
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

              {/* Attachments */}
              <Card>
                <CardHeader>
                  <CardTitle>Attachments</CardTitle>
                  <CardDescription>Project files and resources</CardDescription>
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
                      <span className="font-medium">{mockSubmission.votes.upvotes + mockSubmission.votes.downvotes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Upvotes</span>
                      <span className="font-medium text-green-600">{mockSubmission.votes.upvotes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Downvotes</span>
                      <span className="font-medium text-red-600">{mockSubmission.votes.downvotes}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
