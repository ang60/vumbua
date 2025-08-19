"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Lightbulb, 
  FileText, 
  Trophy, 
  ArrowRight,
  TrendingUp,
  Users,
  Star,
  Calendar,
  Clock
} from "lucide-react"

export default function DashboardPage() {
  // Mock user data
  const user = {
    name: "Sarah Mwangi",
    email: "sarah.mwangi@student.edu",
    avatar: "/avatars/sarah.jpg",
    role: "Student",
    level: "Intermediate"
  }

  // Mock stats data
  const stats = {
    totalSubmissions: 5,
    votesReceived: 127,
    judgeScore: 8.5,
    maxScore: 10,
    rank: 12,
    totalParticipants: 150
  }

  // Mock recent submissions
  const recentSubmissions = [
    {
      id: 1,
      title: "EcoTech - Smart Waste Management",
      status: "Under Review",
      votes: 45,
      score: 8.5,
      submittedAt: "2 hours ago"
    },
    {
      id: 2,
      title: "HealthAI - Disease Prediction",
      status: "Approved",
      votes: 32,
      score: 7.8,
      submittedAt: "1 day ago"
    },
    {
      id: 3,
      title: "EduTech - Learning Platform",
      status: "Pending",
      votes: 18,
      score: 0,
      submittedAt: "3 days ago"
    }
  ]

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

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Welcome Header with Avatar */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.name}! 👋</h1>
          <p className="text-muted-foreground">
            Track your hackathon progress and manage your submissions.
          </p>
          <div className="flex items-center space-x-2 mt-2">
            <Badge variant="outline">{user.role}</Badge>
            <Badge variant="secondary">{user.level}</Badge>
          </div>
        </div>
        <Avatar className="h-16 w-16">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="text-lg font-semibold">
            {user.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Stats Widget */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Your Performance Stats</span>
          </CardTitle>
          <CardDescription>
            Overview of your hackathon participation and achievements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Submissions */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Total Submissions</span>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{stats.totalSubmissions}</div>
              <Progress value={75} className="h-2" />
              <p className="text-xs text-muted-foreground">75% of monthly goal</p>
            </div>

            {/* Votes Received */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Votes Received</span>
                <Users className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{stats.votesReceived}</div>
              <Progress value={85} className="h-2" />
              <p className="text-xs text-muted-foreground">Top 15% of participants</p>
            </div>

            {/* Judge Score */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Judge Score</span>
                <Star className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{stats.judgeScore}/{stats.maxScore}</div>
              <Progress value={85} className="h-2" />
              <p className="text-xs text-muted-foreground">Excellent performance</p>
            </div>
          </div>

          {/* Ranking */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Trophy className="h-5 w-5 text-yellow-600" />
              <span className="font-medium">Current Rank</span>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">#{stats.rank}</div>
              <p className="text-sm text-muted-foreground">out of {stats.totalParticipants} participants</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Lightbulb className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Submit Idea</CardTitle>
                <CardDescription>Share your innovative project</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
                         <Button 
               className="w-full" 
               variant="outline"
               onClick={() => window.location.href = "/submit"}
             >
               Start Submission
               <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <FileText className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-lg">View Submissions</CardTitle>
                <CardDescription>Check your project status</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
                         <Button 
               className="w-full" 
               variant="outline"
               onClick={() => window.location.href = "/submissions"}
             >
               View All
               <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Trophy className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Leaderboard</CardTitle>
                <CardDescription>See how you rank</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline">
              View Rankings
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Submissions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Submissions</CardTitle>
          <CardDescription>
            Your latest project submissions and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentSubmissions.map((submission) => (
              <div key={submission.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="font-medium">{submission.title}</h3>
                    {getStatusBadge(submission.status)}
                  </div>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{submission.votes} votes</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3" />
                      <span>{submission.score}/10</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{submission.submittedAt}</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Deadlines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Upcoming Deadlines</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
              <div>
                <p className="font-medium">AI Innovation Challenge</p>
                <p className="text-sm text-muted-foreground">Final submission deadline</p>
              </div>
              <Badge variant="destructive">2 days left</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <div>
                <p className="font-medium">EcoTech Hackathon</p>
                <p className="text-sm text-muted-foreground">Project presentation</p>
              </div>
              <Badge variant="secondary">1 week left</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
