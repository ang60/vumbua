"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Settings, 
  Palette, 
  Calendar, 
  Globe, 
  Mail, 
  Shield,
  Save,
  RefreshCw,
  Upload,
  Download,
  Eye,
  EyeOff
} from "lucide-react"
import { toast } from "sonner"

interface PlatformSettings {
  // Branding
  platformName: string
  platformDescription: string
  primaryColor: string
  logoUrl: string
  faviconUrl: string
  
  // Deadlines
  registrationDeadline: string
  submissionDeadline: string
  judgingDeadline: string
  resultsAnnouncement: string
  
  // Features
  enableVoting: boolean
  enableComments: boolean
  enableFileUploads: boolean
  maxFileSize: number
  allowedFileTypes: string[]
  
  // Email Settings
  smtpHost: string
  smtpPort: number
  smtpUsername: string
  smtpPassword: string
  fromEmail: string
  fromName: string
  
  // Security
  requireEmailVerification: boolean
  allowRegistration: boolean
  maxTeamSize: number
  minTeamSize: number
}

const defaultSettings: PlatformSettings = {
  // Branding
  platformName: "Vumbua Hackathon",
  platformDescription: "Innovation through collaboration - Join the ultimate hackathon experience",
  primaryColor: "#3b82f6",
  logoUrl: "/logo.png",
  faviconUrl: "/favicon.ico",
  
  // Deadlines
  registrationDeadline: "2024-02-15T23:59:00",
  submissionDeadline: "2024-02-20T23:59:00",
  judgingDeadline: "2024-02-25T23:59:00",
  resultsAnnouncement: "2024-02-28T18:00:00",
  
  // Features
  enableVoting: true,
  enableComments: true,
  enableFileUploads: true,
  maxFileSize: 10,
  allowedFileTypes: ["pdf", "docx", "pptx", "zip", "jpg", "png"],
  
  // Email Settings
  smtpHost: "smtp.gmail.com",
  smtpPort: 587,
  smtpUsername: "noreply@vumbua.com",
  smtpPassword: "********",
  fromEmail: "noreply@vumbua.com",
  fromName: "Vumbua Hackathon",
  
  // Security
  requireEmailVerification: true,
  allowRegistration: true,
  maxTeamSize: 4,
  minTeamSize: 1
}

export function AdminSettings() {
  const [settings, setSettings] = useState<PlatformSettings>(defaultSettings)
  const [showPassword, setShowPassword] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleSaveSettings = async () => {
    setIsSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success("Settings saved successfully!")
    } catch (error) {
      toast.error("Failed to save settings")
    } finally {
      setIsSaving(false)
    }
  }

  const handleResetSettings = () => {
    setSettings(defaultSettings)
    toast.success("Settings reset to defaults")
  }

  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'vumbua-settings.json'
    link.click()
    URL.revokeObjectURL(url)
    toast.success("Settings exported successfully")
  }

  const handleImportSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedSettings = JSON.parse(e.target?.result as string)
        setSettings(importedSettings)
        toast.success("Settings imported successfully")
      } catch (error) {
        toast.error("Invalid settings file")
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Platform Settings</h2>
          <p className="text-muted-foreground">
            Configure platform branding, deadlines, and features.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleResetSettings}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset
          </Button>
          <Button variant="outline" onClick={handleExportSettings}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <label className="cursor-pointer">
            <input
              type="file"
              accept=".json"
              onChange={handleImportSettings}
              className="hidden"
            />
            <Button variant="outline" asChild>
              <span>
                <Upload className="mr-2 h-4 w-4" />
                Import
              </span>
            </Button>
          </label>
          <Button onClick={handleSaveSettings} disabled={isSaving}>
            {isSaving ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Settings
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Branding Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Palette className="h-5 w-5" />
              <span>Branding</span>
            </CardTitle>
            <CardDescription>
              Customize platform appearance and branding.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="platform-name">Platform Name</Label>
              <Input
                id="platform-name"
                value={settings.platformName}
                onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                placeholder="Enter platform name"
              />
            </div>
            
            <div>
              <Label htmlFor="platform-description">Platform Description</Label>
              <Textarea
                id="platform-description"
                value={settings.platformDescription}
                onChange={(e) => setSettings({ ...settings, platformDescription: e.target.value })}
                placeholder="Enter platform description"
                rows={3}
              />
            </div>
            
            <div>
              <Label htmlFor="primary-color">Primary Color</Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="primary-color"
                  type="color"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                  className="w-20 h-10"
                />
                <Input
                  value={settings.primaryColor}
                  onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                  placeholder="#3b82f6"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="logo-url">Logo URL</Label>
              <Input
                id="logo-url"
                value={settings.logoUrl}
                onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                placeholder="/logo.png"
              />
            </div>
            
            <div>
              <Label htmlFor="favicon-url">Favicon URL</Label>
              <Input
                id="favicon-url"
                value={settings.faviconUrl}
                onChange={(e) => setSettings({ ...settings, faviconUrl: e.target.value })}
                placeholder="/favicon.ico"
              />
            </div>
          </CardContent>
        </Card>

        {/* Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Deadlines</span>
            </CardTitle>
            <CardDescription>
              Set important dates and deadlines for the hackathon.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="registration-deadline">Registration Deadline</Label>
              <Input
                id="registration-deadline"
                type="datetime-local"
                value={settings.registrationDeadline.slice(0, 16)}
                onChange={(e) => setSettings({ ...settings, registrationDeadline: e.target.value + ":00" })}
              />
            </div>
            
            <div>
              <Label htmlFor="submission-deadline">Submission Deadline</Label>
              <Input
                id="submission-deadline"
                type="datetime-local"
                value={settings.submissionDeadline.slice(0, 16)}
                onChange={(e) => setSettings({ ...settings, submissionDeadline: e.target.value + ":00" })}
              />
            </div>
            
            <div>
              <Label htmlFor="judging-deadline">Judging Deadline</Label>
              <Input
                id="judging-deadline"
                type="datetime-local"
                value={settings.judgingDeadline.slice(0, 16)}
                onChange={(e) => setSettings({ ...settings, judgingDeadline: e.target.value + ":00" })}
              />
            </div>
            
            <div>
              <Label htmlFor="results-announcement">Results Announcement</Label>
              <Input
                id="results-announcement"
                type="datetime-local"
                value={settings.resultsAnnouncement.slice(0, 16)}
                onChange={(e) => setSettings({ ...settings, resultsAnnouncement: e.target.value + ":00" })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="h-5 w-5" />
              <span>Features</span>
            </CardTitle>
            <CardDescription>
              Enable or disable platform features.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="enable-voting">Enable Voting</Label>
                <p className="text-sm text-muted-foreground">
                  Allow users to vote on submissions
                </p>
              </div>
              <Switch
                id="enable-voting"
                checked={settings.enableVoting}
                onCheckedChange={(checked) => setSettings({ ...settings, enableVoting: checked })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="enable-comments">Enable Comments</Label>
                <p className="text-sm text-muted-foreground">
                  Allow users to comment on submissions
                </p>
              </div>
              <Switch
                id="enable-comments"
                checked={settings.enableComments}
                onCheckedChange={(checked) => setSettings({ ...settings, enableComments: checked })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="enable-file-uploads">Enable File Uploads</Label>
                <p className="text-sm text-muted-foreground">
                  Allow users to upload files with submissions
                </p>
              </div>
              <Switch
                id="enable-file-uploads"
                checked={settings.enableFileUploads}
                onCheckedChange={(checked) => setSettings({ ...settings, enableFileUploads: checked })}
              />
            </div>
            
            <Separator />
            
            <div>
              <Label htmlFor="max-file-size">Maximum File Size (MB)</Label>
              <Input
                id="max-file-size"
                type="number"
                value={settings.maxFileSize}
                onChange={(e) => setSettings({ ...settings, maxFileSize: parseInt(e.target.value) || 0 })}
                min="1"
                max="100"
              />
            </div>
            
            <div>
              <Label htmlFor="allowed-file-types">Allowed File Types</Label>
              <Input
                id="allowed-file-types"
                value={settings.allowedFileTypes.join(", ")}
                onChange={(e) => setSettings({ ...settings, allowedFileTypes: e.target.value.split(", ").filter(t => t.trim()) })}
                placeholder="pdf, docx, pptx, zip, jpg, png"
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Security & Access</span>
            </CardTitle>
            <CardDescription>
              Configure security settings and access controls.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="require-email-verification">Require Email Verification</Label>
                <p className="text-sm text-muted-foreground">
                  Users must verify their email before participating
                </p>
              </div>
              <Switch
                id="require-email-verification"
                checked={settings.requireEmailVerification}
                onCheckedChange={(checked) => setSettings({ ...settings, requireEmailVerification: checked })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="allow-registration">Allow Registration</Label>
                <p className="text-sm text-muted-foreground">
                  Allow new users to register
                </p>
              </div>
              <Switch
                id="allow-registration"
                checked={settings.allowRegistration}
                onCheckedChange={(checked) => setSettings({ ...settings, allowRegistration: checked })}
              />
            </div>
            
            <Separator />
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="min-team-size">Minimum Team Size</Label>
                <Input
                  id="min-team-size"
                  type="number"
                  value={settings.minTeamSize}
                  onChange={(e) => setSettings({ ...settings, minTeamSize: parseInt(e.target.value) || 1 })}
                  min="1"
                  max="10"
                />
              </div>
              
              <div>
                <Label htmlFor="max-team-size">Maximum Team Size</Label>
                <Input
                  id="max-team-size"
                  type="number"
                  value={settings.maxTeamSize}
                  onChange={(e) => setSettings({ ...settings, maxTeamSize: parseInt(e.target.value) || 1 })}
                  min="1"
                  max="10"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Email Settings */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>Email Configuration</span>
            </CardTitle>
            <CardDescription>
              Configure SMTP settings for sending emails.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="smtp-host">SMTP Host</Label>
                <Input
                  id="smtp-host"
                  value={settings.smtpHost}
                  onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
                  placeholder="smtp.gmail.com"
                />
              </div>
              
              <div>
                <Label htmlFor="smtp-port">SMTP Port</Label>
                <Input
                  id="smtp-port"
                  type="number"
                  value={settings.smtpPort}
                  onChange={(e) => setSettings({ ...settings, smtpPort: parseInt(e.target.value) || 587 })}
                  placeholder="587"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="smtp-username">SMTP Username</Label>
                <Input
                  id="smtp-username"
                  value={settings.smtpUsername}
                  onChange={(e) => setSettings({ ...settings, smtpUsername: e.target.value })}
                  placeholder="noreply@vumbua.com"
                />
              </div>
              
              <div>
                <Label htmlFor="smtp-password">SMTP Password</Label>
                <div className="relative">
                  <Input
                    id="smtp-password"
                    type={showPassword ? "text" : "password"}
                    value={settings.smtpPassword}
                    onChange={(e) => setSettings({ ...settings, smtpPassword: e.target.value })}
                    placeholder="Enter SMTP password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="from-email">From Email</Label>
                <Input
                  id="from-email"
                  type="email"
                  value={settings.fromEmail}
                  onChange={(e) => setSettings({ ...settings, fromEmail: e.target.value })}
                  placeholder="noreply@vumbua.com"
                />
              </div>
              
              <div>
                <Label htmlFor="from-name">From Name</Label>
                <Input
                  id="from-name"
                  value={settings.fromName}
                  onChange={(e) => setSettings({ ...settings, fromName: e.target.value })}
                  placeholder="Vumbua Hackathon"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
