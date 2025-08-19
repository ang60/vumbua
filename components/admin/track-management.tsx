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
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Lightbulb,
  Code,
  TrendingUp,
  Users,
  FileText,
  Calendar,
  CheckCircle,
  XCircle
} from "lucide-react"
import { toast } from "sonner"

// Mock track data
const mockTracks = [
  {
    id: 1,
    name: "Ideation",
    description: "Early-stage ideas and concepts. Focus on innovation and creativity.",
    icon: "Lightbulb",
    color: "text-blue-600",
    status: "active",
    submissions: 25,
    maxParticipants: 50,
    createdAt: "2024-01-01"
  },
  {
    id: 2,
    name: "Prototype",
    description: "Working prototypes and MVPs. Demonstrate technical feasibility.",
    icon: "Code",
    color: "text-green-600",
    status: "active",
    submissions: 42,
    maxParticipants: 75,
    createdAt: "2024-01-01"
  },
  {
    id: 3,
    name: "Market-Ready",
    description: "Production-ready solutions with market validation.",
    icon: "TrendingUp",
    color: "text-purple-600",
    status: "active",
    submissions: 22,
    maxParticipants: 30,
    createdAt: "2024-01-01"
  },
  {
    id: 4,
    name: "AI/ML",
    description: "Artificial Intelligence and Machine Learning projects.",
    icon: "Code",
    color: "text-orange-600",
    status: "inactive",
    submissions: 0,
    maxParticipants: 40,
    createdAt: "2024-01-15"
  }
]

const statusOptions = [
  { value: "active", label: "Active", color: "bg-green-100 text-green-800" },
  { value: "inactive", label: "Inactive", color: "bg-gray-100 text-gray-800" },
  { value: "draft", label: "Draft", color: "bg-yellow-100 text-yellow-800" }
]

const iconOptions = [
  { value: "Lightbulb", label: "Lightbulb", icon: Lightbulb },
  { value: "Code", label: "Code", icon: Code },
  { value: "TrendingUp", label: "Trending Up", icon: TrendingUp },
  { value: "Users", label: "Users", icon: Users },
  { value: "FileText", label: "File Text", icon: FileText }
]

const colorOptions = [
  { value: "text-blue-600", label: "Blue" },
  { value: "text-green-600", label: "Green" },
  { value: "text-purple-600", label: "Purple" },
  { value: "text-orange-600", label: "Orange" },
  { value: "text-red-600", label: "Red" },
  { value: "text-pink-600", label: "Pink" }
]

interface Track {
  id: number
  name: string
  description: string
  icon: string
  color: string
  status: string
  submissions: number
  maxParticipants: number
  createdAt: string
}

export function TrackManagement() {
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [tracks, setTracks] = useState<Track[]>(mockTracks)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null)
  const [newTrack, setNewTrack] = useState({
    name: "",
    description: "",
    icon: "Lightbulb",
    color: "text-blue-600",
    status: "active",
    maxParticipants: 50
  })

  const getIconComponent = (iconName: string) => {
    const iconOption = iconOptions.find(icon => icon.value === iconName)
    return iconOption?.icon || Lightbulb
  }

  const columns: ColumnDef<Track>[] = [
    {
      accessorKey: "name",
      header: "Track",
      cell: ({ row }) => {
        const track = row.original
        const IconComponent = getIconComponent(track.icon)
        return (
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg bg-gray-100 ${track.color}`}>
              <IconComponent className="h-5 w-5" />
            </div>
            <div>
              <div className="font-medium">{track.name}</div>
              <div className="text-sm text-muted-foreground max-w-xs truncate">
                {track.description}
              </div>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        const statusOption = statusOptions.find(s => s.value === status)
        return (
          <Badge className={statusOption?.color}>
            {statusOption?.label}
          </Badge>
        )
      },
    },
    {
      accessorKey: "submissions",
      header: "Submissions",
      cell: ({ row }) => {
        const submissions = row.getValue("submissions") as number
        const maxParticipants = row.original.maxParticipants
        return (
          <div className="text-sm">
            <div className="font-medium">{submissions}</div>
            <div className="text-muted-foreground">of {maxParticipants}</div>
          </div>
        )
      },
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt"))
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
        const track = row.original
        return (
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleEditTrack(track)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDeleteTrack(track)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data: tracks,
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

  const handleAddTrack = () => {
    if (!newTrack.name || !newTrack.description) {
      toast.error("Please fill in all required fields")
      return
    }

    const track: Track = {
      id: Math.max(...tracks.map(t => t.id)) + 1,
      name: newTrack.name,
      description: newTrack.description,
      icon: newTrack.icon,
      color: newTrack.color,
      status: newTrack.status,
      submissions: 0,
      maxParticipants: newTrack.maxParticipants,
      createdAt: new Date().toISOString().split('T')[0]
    }

    setTracks([...tracks, track])
    setNewTrack({
      name: "",
      description: "",
      icon: "Lightbulb",
      color: "text-blue-600",
      status: "active",
      maxParticipants: 50
    })
    setIsAddDialogOpen(false)
    toast.success("Track added successfully")
  }

  const handleEditTrack = (track: Track) => {
    setSelectedTrack(track)
    setIsEditDialogOpen(true)
  }

  const handleUpdateTrack = () => {
    if (!selectedTrack) return

    setTracks(tracks.map(track => 
      track.id === selectedTrack.id ? selectedTrack : track
    ))
    setIsEditDialogOpen(false)
    setSelectedTrack(null)
    toast.success("Track updated successfully")
  }

  const handleDeleteTrack = (track: Track) => {
    setSelectedTrack(track)
    setIsDeleteDialogOpen(true)
  }

  const confirmDeleteTrack = () => {
    if (!selectedTrack) return

    if (selectedTrack.submissions > 0) {
      toast.error("Cannot delete track with existing submissions")
      return
    }

    setTracks(tracks.filter(track => track.id !== selectedTrack.id))
    setIsDeleteDialogOpen(false)
    setSelectedTrack(null)
    toast.success("Track deleted successfully")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5" />
                <span>Track Management</span>
              </CardTitle>
              <CardDescription>
                Manage hackathon tracks, categories, and participant limits.
              </CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Track
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Track</DialogTitle>
                  <DialogDescription>
                    Create a new hackathon track with appropriate settings.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="track-name">Track Name</Label>
                    <Input
                      id="track-name"
                      value={newTrack.name}
                      onChange={(e) => setNewTrack({ ...newTrack, name: e.target.value })}
                      placeholder="Enter track name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="track-description">Description</Label>
                    <Textarea
                      id="track-description"
                      value={newTrack.description}
                      onChange={(e) => setNewTrack({ ...newTrack, description: e.target.value })}
                      placeholder="Enter track description"
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="track-icon">Icon</Label>
                      <Select value={newTrack.icon} onValueChange={(value) => setNewTrack({ ...newTrack, icon: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {iconOptions.map((icon) => (
                            <SelectItem key={icon.value} value={icon.value}>
                              <div className="flex items-center space-x-2">
                                <icon.icon className="h-4 w-4" />
                                <span>{icon.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="track-color">Color</Label>
                      <Select value={newTrack.color} onValueChange={(value) => setNewTrack({ ...newTrack, color: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {colorOptions.map((color) => (
                            <SelectItem key={color.value} value={color.value}>
                              <div className="flex items-center space-x-2">
                                <div className={`w-4 h-4 rounded-full ${color.value.replace('text-', 'bg-')}`} />
                                <span>{color.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="track-status">Status</Label>
                      <Select value={newTrack.status} onValueChange={(value) => setNewTrack({ ...newTrack, status: value })}>
                        <SelectTrigger>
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
                    </div>
                    <div>
                      <Label htmlFor="track-participants">Max Participants</Label>
                      <Input
                        id="track-participants"
                        type="number"
                        value={newTrack.maxParticipants}
                        onChange={(e) => setNewTrack({ ...newTrack, maxParticipants: parseInt(e.target.value) || 0 })}
                        min="1"
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddTrack}>
                    Add Track
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tracks..."
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="max-w-sm"
              />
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
                        No tracks found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit Track Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Track</DialogTitle>
            <DialogDescription>
              Update track information and settings.
            </DialogDescription>
          </DialogHeader>
          {selectedTrack && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-track-name">Track Name</Label>
                <Input
                  id="edit-track-name"
                  value={selectedTrack.name}
                  onChange={(e) => setSelectedTrack({ ...selectedTrack, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-track-description">Description</Label>
                <Textarea
                  id="edit-track-description"
                  value={selectedTrack.description}
                  onChange={(e) => setSelectedTrack({ ...selectedTrack, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-track-icon">Icon</Label>
                  <Select value={selectedTrack.icon} onValueChange={(value) => setSelectedTrack({ ...selectedTrack, icon: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {iconOptions.map((icon) => (
                        <SelectItem key={icon.value} value={icon.value}>
                          <div className="flex items-center space-x-2">
                            <icon.icon className="h-4 w-4" />
                            <span>{icon.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-track-color">Color</Label>
                  <Select value={selectedTrack.color} onValueChange={(value) => setSelectedTrack({ ...selectedTrack, color: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {colorOptions.map((color) => (
                        <SelectItem key={color.value} value={color.value}>
                          <div className="flex items-center space-x-2">
                            <div className={`w-4 h-4 rounded-full ${color.value.replace('text-', 'bg-')}`} />
                            <span>{color.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-track-status">Status</Label>
                  <Select value={selectedTrack.status} onValueChange={(value) => setSelectedTrack({ ...selectedTrack, status: value })}>
                    <SelectTrigger>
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
                </div>
                <div>
                  <Label htmlFor="edit-track-participants">Max Participants</Label>
                  <Input
                    id="edit-track-participants"
                    type="number"
                    value={selectedTrack.maxParticipants}
                    onChange={(e) => setSelectedTrack({ ...selectedTrack, maxParticipants: parseInt(e.target.value) || 0 })}
                    min="1"
                  />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateTrack}>
              Update Track
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Track Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Track</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this track? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {selectedTrack && (
            <div className="p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg bg-gray-100 ${selectedTrack.color}`}>
                  {(() => {
                    const IconComponent = getIconComponent(selectedTrack.icon)
                    return <IconComponent className="h-5 w-5" />
                  })()}
                </div>
                <div>
                  <div className="font-medium">{selectedTrack.name}</div>
                  <div className="text-sm text-muted-foreground">{selectedTrack.description}</div>
                  {selectedTrack.submissions > 0 && (
                    <div className="text-sm text-red-600 mt-1">
                      ⚠️ This track has {selectedTrack.submissions} submissions
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={confirmDeleteTrack}
              disabled={selectedTrack?.submissions > 0}
            >
              Delete Track
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
