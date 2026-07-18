"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { demoTasks } from "@/lib/demo-data"
import { formatDate } from "@/lib/utils"
import { Plus, Search, CheckSquare, Check, Clock, AlertCircle, Trash2 } from "lucide-react"
import type { Task, TaskStatus, TaskPriority } from "@/types"

const statusColors: Record<TaskStatus, string> = {
  todo: "bg-slate-100 text-slate-800",
  in_progress: "bg-blue-100 text-blue-800",
  review: "bg-yellow-100 text-yellow-800",
  done: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
}

const priorityColors: Record<TaskPriority, string> = {
  low: "text-slate-500",
  medium: "text-yellow-600",
  high: "text-orange-600",
  urgent: "text-red-600 font-semibold",
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(demoTasks)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [showCreate, setShowCreate] = useState(false)

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || t.status === statusFilter
    return matchSearch && matchStatus
  })

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const newTask: Task = {
      id: `t${Date.now()}`,
      business_id: "demo-business-1",
      title: fd.get("title") as string,
      description: fd.get("description") as string,
      status: (fd.get("status") as TaskStatus) || "todo",
      priority: (fd.get("priority") as TaskPriority) || "medium",
      due_date: fd.get("due_date") as string,
      assigned_to: null,
      related_type: null,
      related_id: null,
      is_recurring: false,
      recurrence_pattern: null,
      created_by: "demo-user",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    setTasks([newTask, ...tasks])
    setShowCreate(false)
  }

  const toggleComplete = (id: string) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status: t.status === "done" ? "todo" : "done", updated_at: new Date().toISOString() } : t
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tasks</h1>
          <p className="text-muted-foreground">{tasks.filter(t => t.status !== "done").length} pending • {tasks.filter(t => t.status === "done").length} completed</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add Task
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-40">
          <option value="">All Status</option>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="review">Review</option>
          <option value="done">Done</option>
          <option value="cancelled">Cancelled</option>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <CheckSquare className="w-12 h-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No tasks found</h3>
              <p className="text-sm text-muted-foreground mb-4">Add your first task</p>
              <Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4 mr-2" /> Add Task</Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((task) => (
                  <TableRow key={task.id} className={task.status === "done" ? "opacity-60" : ""}>
                    <TableCell>
                      <button onClick={() => toggleComplete(task.id)} className="w-5 h-5 rounded border flex items-center justify-center hover:bg-accent">
                        {task.status === "done" && <Check className="w-3 h-3 text-green-600" />}
                      </button>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className={`font-medium ${task.status === "done" ? "line-through" : ""}`}>{task.title}</p>
                        {task.description && <p className="text-xs text-muted-foreground truncate max-w-md">{task.description}</p>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-0.5 rounded-full text-xs capitalize ${statusColors[task.status]}`}>
                        {task.status.replace("_", " ")}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`text-sm capitalize ${priorityColors[task.priority]}`}>{task.priority}</span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {task.due_date ? (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {formatDate(task.due_date)}
                        </span>
                      ) : "-"}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent onClose={() => setShowCreate(false)}>
          <DialogHeader>
            <DialogTitle>Add Task</DialogTitle>
            <DialogDescription>Create a new task or follow-up.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" name="title" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" rows={2} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select id="priority" name="priority" defaultValue="medium">
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select id="status" name="status" defaultValue="todo">
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="due_date">Due Date</Label>
                <Input id="due_date" name="due_date" type="date" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button type="submit">Add Task</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
