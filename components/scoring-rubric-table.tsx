"use client"

import { useState } from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  SortingState,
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
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  ArrowUpDown, 
  Award, 
  Star,
  TrendingUp,
  TrendingDown,
  Minus
} from "lucide-react"

export interface RubricCriterion {
  id: string
  name: string
  description: string
  maxScore: number
  weight: number // Weight for weighted scoring
}

export interface RubricScore {
  criterionId: string
  score: number
  comments?: string
}

interface ScoringRubricTableProps {
  criteria: RubricCriterion[]
  scores: Record<string, number>
  onScoreChange: (criterionId: string, score: number) => void
  showWeights?: boolean
  showTrends?: boolean
}

export function ScoringRubricTable({ 
  criteria, 
  scores, 
  onScoreChange, 
  showWeights = true,
  showTrends = true 
}: ScoringRubricTableProps) {
  const [sorting, setSorting] = useState<SortingState>([])

  const columns: ColumnDef<RubricCriterion>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-auto p-0 font-semibold"
          >
            Criterion
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
      cell: ({ row }) => {
        const criterion = row.original
        return (
          <div className="space-y-1">
            <div className="font-medium">{criterion.name}</div>
            <div className="text-sm text-muted-foreground max-w-md">
              {criterion.description}
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "weight",
      header: "Weight",
      cell: ({ row }) => {
        const criterion = row.original
        if (!showWeights) return null
        return (
          <div className="flex items-center space-x-2">
            <Badge variant="outline">{criterion.weight}%</Badge>
          </div>
        )
      },
    },
    {
      accessorKey: "score",
      header: "Score",
      cell: ({ row }) => {
        const criterion = row.original
        const currentScore = scores[criterion.id] || 0
        
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current: {currentScore}/{criterion.maxScore}</span>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="text-sm">
                  {currentScore >= criterion.maxScore * 0.9 ? "Excellent" :
                   currentScore >= criterion.maxScore * 0.8 ? "Good" :
                   currentScore >= criterion.maxScore * 0.7 ? "Fair" :
                   currentScore >= criterion.maxScore * 0.6 ? "Needs Improvement" : "Poor"}
                </span>
              </div>
            </div>
            <Slider
              value={[currentScore]}
              onValueChange={(value) => onScoreChange(criterion.id, value[0])}
              max={criterion.maxScore}
              min={0}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>{Math.floor(criterion.maxScore / 2)}</span>
              <span>{criterion.maxScore}</span>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "trend",
      header: "Trend",
      cell: ({ row }) => {
        const criterion = row.original
        const currentScore = scores[criterion.id] || 0
        const maxScore = criterion.maxScore
        
        if (!showTrends) return null
        
        const percentage = (currentScore / maxScore) * 100
        
        return (
          <div className="flex items-center space-x-2">
            {percentage >= 90 ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : percentage >= 70 ? (
              <Minus className="h-4 w-4 text-yellow-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-600" />
            )}
            <span className="text-sm font-medium">{percentage.toFixed(0)}%</span>
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data: criteria,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
  })

  const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0)
  const maxTotalScore = criteria.reduce((sum, criterion) => sum + criterion.maxScore, 0)
  const averageScore = criteria.length > 0 ? totalScore / criteria.length : 0
  
  // Calculate weighted score if weights are available
  const weightedScore = showWeights 
    ? criteria.reduce((sum, criterion) => {
        const score = scores[criterion.id] || 0
        return sum + (score * criterion.weight / 100)
      }, 0)
    : totalScore

  return (
    <div className="space-y-6">
      {/* Score Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Award className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{totalScore}/{maxTotalScore}</p>
                <p className="text-sm text-muted-foreground">Total Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">{averageScore.toFixed(1)}/10</p>
                <p className="text-sm text-muted-foreground">Average Score</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {showWeights && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{weightedScore.toFixed(1)}</p>
                  <p className="text-sm text-muted-foreground">Weighted Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Rubric Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5" />
            <span>Scoring Rubric</span>
          </CardTitle>
          <CardDescription>
            Evaluate each criterion using the sliders below. Scores are automatically calculated.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id} className="whitespace-nowrap">
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      )
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className="align-top">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                      No criteria available.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Overall Performance</span>
              <Badge variant={
                totalScore >= maxTotalScore * 0.9 ? "default" :
                totalScore >= maxTotalScore * 0.8 ? "secondary" :
                totalScore >= maxTotalScore * 0.7 ? "outline" : "destructive"
              }>
                {totalScore >= maxTotalScore * 0.9 ? "Excellent" :
                 totalScore >= maxTotalScore * 0.8 ? "Good" :
                 totalScore >= maxTotalScore * 0.7 ? "Fair" : "Needs Improvement"}
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Completion Rate</span>
                <span>{((totalScore / maxTotalScore) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(totalScore / maxTotalScore) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
