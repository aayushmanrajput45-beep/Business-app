"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { formatCurrency, formatDate } from "@/lib/utils"
import { demoCustomers } from "@/lib/demo-data"
import { Plus, FolderKanban, Calendar, Users, TrendingUp, Edit, Trash2 } from "lucide-react"
import type { Project, ProjectStatus } from "@/types"

const statusColors: Record<ProjectStatus, string> = {
  planning: "bg-slate-100 text-slate-800",
  active: "bg-green-100 text-green-800",
  on_hold: "bg-yellow-100 text-yellow-800",
  completed: "bg-blue-100 text-blue-800",
  cancelled: "bg-red-100 text-red-800",
}

const initialProjects: Project[] = [
  {
    id: "proj1", business_id: "demo-business-1", name: "Kumar Residence Wiring",
    description: "Complete electrical wiring for new 3BHK apartment",
    customer_id: "c1", status: "active",
    start_date: "2024-06-01", end_date: "2024-08-15", budget: 185000, progress: 65,
    created_by: "demo-user", created_at: "2024-06-01T00:00:00Z", updated_at: "2024-07-15T00:00:00Z",
  },
  {
    id: "proj2", business_id: "demo-business-1", name: "Patel Corp AMC",
    description: "Annual maintenance contract - quarterly visits",
    customer_id: "c3", status: "active",
    start_date: "2024-04-01", end_date: "2025-03-31", budget: 25000, progress: 40,
    created_by: "demo-user", created_at: "2024-04-01T00:00:00Z", updated_at: "2024-07-01T00:00:00Z",
  },
]

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [showCreate, setShowCreate] = useState(false)

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const newProject: Project = {
      id: `proj${Date.now()}`,
      business_id: "demo-business-1",
      name: fd.get("name") as string,
      description: fd.get("description") as string,
      customer_id: fd.get("customer_id") as string || null,
      status: (fd.get("status") as ProjectStatus) || "planning",
      start_date: fd.get("start_date") as string,
      end_date: fd.get("end_date") as string,
      budget: fd.get("budget") ? Number(fd.get("budget")) : null,
      progress: 0,
      created_by: "demo-user",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    setProjects([newProject, ...projects])
    setShowCreate(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-muted-foreground">{projects.length} active projects</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" /> New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FolderKanban className="w-12 h-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
            <p className="text-sm text-muted-foreground mb-4">Create your first project</p>
            <Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4 mr-2" /> New Project</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => {
            const customer = demoCustomers.find(c => c.id === project.customer_id)
            return (
              <Card key={project.id} className="card-interactive">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{project.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs capitalize ${statusColors[project.status]}`}>
                      {project.status.replace("_", " ")}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${project.progress}%` }} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      {customer && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Users className="w-3 h-3" /> {customer.name}
                        </div>
                      )}
                      {project.budget && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <TrendingUp className="w-3 h-3" /> {formatCurrency(project.budget)}
                        </div>
                      )}
                      {project.start_date && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="w-3 h-3" /> {formatDate(project.start_date)}
                        </div>
                      )}
                      {project.end_date && (
                        <div className="text-muted-foreground">
                          → {formatDate(project.end_date)}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent onClose={() => setShowCreate(false)}>
          <DialogHeader>
            <DialogTitle>New Project</DialogTitle>
            <DialogDescription>Create a new project for your business.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Project Name *</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" rows={2} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customer_id">Customer</Label>
              <Select id="customer_id" name="customer_id">
                <option value="">Select customer...</option>
                {demoCustomers.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start_date">Start Date</Label>
                <Input id="start_date" name="start_date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end_date">End Date</Label>
                <Input id="end_date" name="end_date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Budget (₹)</Label>
                <Input id="budget" name="budget" type="number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select id="status" name="status" defaultValue="planning">
                  <option value="planning">Planning</option>
                  <option value="active">Active</option>
                  <option value="on_hold">On Hold</option>
                  <option value="completed">Completed</option>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button type="submit">Create Project</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
