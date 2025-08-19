"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { 
  Loader2, 
  Upload, 
  X, 
  Plus,
  Lightbulb,
  Code,
  TrendingUp,
  FileText,
  Link,
  Video,
  Github
} from "lucide-react"

const submissionSchema = z.object({
  track: z.enum(["ideation", "prototype", "market-ready"], {
    required_error: "Please select a track",
  }),
  title: z.string().min(5, "Title must be at least 5 characters").max(100, "Title must be less than 100 characters"),
  description: z.string().min(20, "Description must be at least 20 characters").max(1000, "Description must be less than 1000 characters"),
  pdfFile: z.string().optional(),
  presentationFile: z.string().optional(),
  figmaLink: z.string().url("Please enter a valid Figma URL").optional().or(z.literal("")),
  githubLink: z.string().url("Please enter a valid GitHub URL").optional().or(z.literal("")),
  videoUrl: z.string().url("Please enter a valid video URL").optional().or(z.literal("")),
  tags: z.array(z.string()).min(1, "At least one tag is required").max(5, "Maximum 5 tags allowed"),
})

type SubmissionFormData = z.infer<typeof submissionSchema>

const trackOptions = [
  {
    value: "ideation",
    label: "Ideation",
    description: "Share your innovative ideas and concepts",
    icon: Lightbulb,
    color: "text-blue-600"
  },
  {
    value: "prototype",
    label: "Prototype", 
    description: "Show your working prototype or MVP",
    icon: Code,
    color: "text-green-600"
  },
  {
    value: "market-ready",
    label: "Market-Ready",
    description: "Present your market-ready solution",
    icon: TrendingUp,
    color: "text-purple-600"
  }
]

export default function SubmitPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [tagInput, setTagInput] = useState("")
  const [selectedFiles, setSelectedFiles] = useState<{
    pdf?: File
    presentation?: File
  }>({})

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SubmissionFormData>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      track: "ideation",
      tags: []
    }
  })

  const watchedTrack = watch("track")
  const watchedTags = watch("tags")

  const handleFileChange = (type: "pdf" | "presentation", file: File | null) => {
    if (file) {
      setSelectedFiles(prev => ({ ...prev, [type]: file }))
      setValue(type === "pdf" ? "pdfFile" : "presentationFile", file.name)
    } else {
      setSelectedFiles(prev => {
        const newFiles = { ...prev }
        delete newFiles[type]
        return newFiles
      })
      setValue(type === "pdf" ? "pdfFile" : "presentationFile", "")
    }
  }

  const handleTagInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault()
      addTag()
    }
  }

  const addTag = () => {
    const trimmedTag = tagInput.trim().toLowerCase()
    if (trimmedTag && !watchedTags.includes(trimmedTag) && watchedTags.length < 5) {
      setValue("tags", [...watchedTags, trimmedTag])
      setTagInput("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setValue("tags", watchedTags.filter(tag => tag !== tagToRemove))
  }

  const onSubmit = async (data: SubmissionFormData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log("Submission data:", data)
      console.log("Selected files:", selectedFiles)
      
      toast.success("Project submitted successfully! 🎉")
      // Reset form or redirect
    } catch (error) {
      toast.error("Failed to submit project. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const selectedTrack = trackOptions.find(track => track.value === watchedTrack)

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Submit Your Project</h1>
          <p className="text-muted-foreground">
            Share your innovative hackathon project with the community
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Track Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Track</CardTitle>
              <CardDescription>
                Choose the track that best describes your project stage
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs 
                value={watchedTrack} 
                onValueChange={(value) => setValue("track", value as "ideation" | "prototype" | "market-ready")}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-3">
                  {trackOptions.map((track) => (
                    <TabsTrigger key={track.value} value={track.value} className="flex items-center space-x-2">
                      <track.icon className="h-4 w-4" />
                      <span>{track.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
                
                {trackOptions.map((track) => (
                  <TabsContent key={track.value} value={track.value} className="mt-6">
                    <div className="flex items-start space-x-4 p-4 border rounded-lg">
                      <div className={`p-2 rounded-lg bg-muted ${track.color}`}>
                        <track.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{track.label}</h3>
                        <p className="text-sm text-muted-foreground">{track.description}</p>
                      </div>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
              {errors.track && (
                <p className="text-sm text-red-500 mt-2">{errors.track.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Project Details */}
          <Card>
            <CardHeader>
              <CardTitle>Project Details</CardTitle>
              <CardDescription>
                Provide essential information about your project
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Project Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter your project title"
                  {...register("title")}
                  className={errors.title ? "border-red-500" : ""}
                />
                {errors.title && (
                  <p className="text-sm text-red-500">{errors.title.message}</p>
                )}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Project Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project, its features, and the problem it solves..."
                  rows={6}
                  {...register("description")}
                  className={errors.description ? "border-red-500" : ""}
                />
                {errors.description && (
                  <p className="text-sm text-red-500">{errors.description.message}</p>
                )}
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <Label htmlFor="tags">Tags *</Label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Input
                      id="tags"
                      placeholder="Add tags (press Enter or comma to add)"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleTagInputKeyDown}
                      className="flex-1"
                    />
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={addTag}
                      disabled={!tagInput.trim() || watchedTags.length >= 5}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {watchedTags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {watchedTags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="flex items-center space-x-1">
                          <span>{tag}</span>
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  <p className="text-xs text-muted-foreground">
                    {watchedTags.length}/5 tags • Use tags to help others discover your project
                  </p>
                </div>
                {errors.tags && (
                  <p className="text-sm text-red-500">{errors.tags.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* File Uploads & Links */}
          <Card>
            <CardHeader>
              <CardTitle>Project Files & Links</CardTitle>
              <CardDescription>
                Upload files or provide links to showcase your project
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* PDF Upload */}
              <div className="space-y-2">
                <Label htmlFor="pdfFile" className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Project Documentation (PDF)</span>
                </Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="pdfFile"
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFileChange("pdf", e.target.files?.[0] || null)}
                    className="flex-1"
                  />
                  {selectedFiles.pdf && (
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleFileChange("pdf", null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                {selectedFiles.pdf && (
                  <p className="text-sm text-green-600 flex items-center space-x-1">
                    <Upload className="h-4 w-4" />
                    <span>{selectedFiles.pdf.name}</span>
                  </p>
                )}
              </div>

              {/* Presentation Upload */}
              <div className="space-y-2">
                <Label htmlFor="presentationFile" className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Presentation (PPTX)</span>
                </Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="presentationFile"
                    type="file"
                    accept=".pptx,.ppt"
                    onChange={(e) => handleFileChange("presentation", e.target.files?.[0] || null)}
                    className="flex-1"
                  />
                  {selectedFiles.presentation && (
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleFileChange("presentation", null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                {selectedFiles.presentation && (
                  <p className="text-sm text-green-600 flex items-center space-x-1">
                    <Upload className="h-4 w-4" />
                    <span>{selectedFiles.presentation.name}</span>
                  </p>
                )}
              </div>

              {/* Figma Link */}
              <div className="space-y-2">
                <Label htmlFor="figmaLink" className="flex items-center space-x-2">
                  <Link className="h-4 w-4" />
                  <span>Figma Design Link</span>
                </Label>
                <Input
                  id="figmaLink"
                  type="url"
                  placeholder="https://www.figma.com/file/..."
                  {...register("figmaLink")}
                  className={errors.figmaLink ? "border-red-500" : ""}
                />
                {errors.figmaLink && (
                  <p className="text-sm text-red-500">{errors.figmaLink.message}</p>
                )}
              </div>

              {/* GitHub Link */}
              <div className="space-y-2">
                <Label htmlFor="githubLink" className="flex items-center space-x-2">
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </Label>
                <Input
                  id="githubLink"
                  type="url"
                  placeholder="https://github.com/username/repository"
                  {...register("githubLink")}
                  className={errors.githubLink ? "border-red-500" : ""}
                />
                {errors.githubLink && (
                  <p className="text-sm text-red-500">{errors.githubLink.message}</p>
                )}
              </div>

              {/* Video URL */}
              <div className="space-y-2">
                <Label htmlFor="videoUrl" className="flex items-center space-x-2">
                  <Video className="h-4 w-4" />
                  <span>Demo Video URL</span>
                </Label>
                <Input
                  id="videoUrl"
                  type="url"
                  placeholder="https://youtube.com/watch?v=... or https://vimeo.com/..."
                  {...register("videoUrl")}
                  className={errors.videoUrl ? "border-red-500" : ""}
                />
                {errors.videoUrl && (
                  <p className="text-sm text-red-500">{errors.videoUrl.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline">
              Save Draft
            </Button>
            <Button type="submit" disabled={isLoading} className="min-w-[120px]">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Project"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
