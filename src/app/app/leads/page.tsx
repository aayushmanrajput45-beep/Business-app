"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { demoLeads } from "@/lib/demo-data"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, UserPlus, LayoutGrid, List } from "lucide-react"
import type { Lead, LeadStatus, LeadPriority, LeadSource } from "@/types"

const statusColors: Record<LeadStatus, string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  qualified: "bg-purple-100 text-purple-800",
  proposal: "bg-orange-100 text-orange-800",
  negotiation: "bg-cyan-100 text-cyan-800",
  won: "bg-green-100 text-green-800",
  lost: "bg-red-100 text-red-800",
}

const priorityColors: Record<LeadPriority, string> = {
  low: "text-slate-500",
  medium: "text-yellow-600",
  high: "text-orange-600",
  urgent: "text-red-600",
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(demoLeads)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("")
  const [viewMode, setViewMode] = useState<"table" | "kanban">("table")
  const [showCreate, setShowCreate] = useState(false)
  const [editingLead, setEditingLead] = useState<Lead | null>(null)

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email?.toLowerCase().includes(search.toLowerCase()) ||
      lead.company?.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = !statusFilter || lead.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleCreate = (data: Partial<Lead>) => {
    const newLead: Lead = {
      id: `l${Date.now()}`,
      business_id: "demo-business-1",
      name: data.name || "",
      email: data.email || null,
      phone: data.phone || null,
      company: data.company || null,
      source: (data.source as LeadSource) || "website",
      status: (data.status as LeadStatus) || "new",
      priority: (data.priority as LeadPriority) || "medium",
      estimated_value: data.estimated_value || null,
      assigned_to: null,
      next_follow_up: data.next_follow_up || null,
      notes: data.notes || null,
      lost_reason: null,
      tags: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    setLeads([newLead, ...leads])
    setShowCreate(false)
  }

  const handleDelete = (id: string) => {
    setLeads(leads.filter(l => l.id !== id))
  }

  const kanbanColumns: LeadStatus[] = ["new", "contacted", "qualified", "proposal", "negotiation", "won", "lost"]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Leads</h1>
          <p className="text-muted-foreground">Manage your sales pipeline and potential customers.</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add Lead
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-48">
          <option value="">All Status</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="qualified">Qualified</option>
          <option value="proposal">Proposal</option>
          <option value="negotiation">Negotiation</option>
          <option value="won">Won</option>
          <option value="lost">Lost</option>
        </Select>
        <div className="flex gap-1">
          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("table")}
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === "kanban" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("kanban")}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      {viewMode === "table" ? (
        <Card>
          <CardContent className="p-0">
            {filteredLeads.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <UserPlus className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No leads found</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {search || statusFilter ? "Try adjusting your filters" : "Add your first lead to get started"}
                </p>
                {!search && !statusFilter && (
                  <Button onClick={() => setShowCreate(true)}>
                    <Plus className="w-4 h-4 mr-2" /> Add Lead
                  </Button>
                )}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Follow-up</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">{lead.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{lead.company || "-"}</TableCell>
                      <TableCell>
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[lead.status]}`}>
                          {lead.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`text-sm capitalize ${priorityColors[lead.priority]}`}>
                          {lead.priority}
                        </span>
                      </TableCell>
                      <TableCell>{lead.estimated_value ? formatCurrency(lead.estimated_value) : "-"}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {lead.next_follow_up ? formatDate(lead.next_follow_up) : "-"}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(lead.id)}>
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
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {kanbanColumns.map((status) => {
            const columnLeads = filteredLeads.filter(l => l.status === status)
            return (
              <div key={status} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold capitalize">{status}</h3>
                  <Badge variant="secondary">{columnLeads.length}</Badge>
                </div>
                <div className="space-y-2">
                  {columnLeads.map((lead) => (
                    <Card key={lead.id} className="card-interactive">
                      <CardContent className="p-3">
                        <p className="font-medium text-sm">{lead.name}</p>
                        <p className="text-xs text-muted-foreground">{lead.company || lead.email}</p>
                        {lead.estimated_value && (
                          <p className="text-xs font-medium mt-1">{formatCurrency(lead.estimated_value)}</p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Create Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent onClose={() => setShowCreate(false)}>
          <DialogHeader>
            <DialogTitle>Add New Lead</DialogTitle>
            <DialogDescription>Fill in the details to add a new lead to your pipeline.</DialogDescription>
          </DialogHeader>
          <LeadForm onSubmit={handleCreate} onCancel={() => setShowCreate(false)} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function LeadForm({ onSubmit, onCancel }: { onSubmit: (data: Partial<Lead>) => void; onCancel: () => void }) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    onSubmit({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      company: formData.get("company") as string,
      source: formData.get("source") as LeadSource,
      status: formData.get("status") as LeadStatus,
      priority: formData.get("priority") as LeadPriority,
      estimated_value: formData.get("estimated_value") ? Number(formData.get("estimated_value")) : null,
      next_follow_up: formData.get("next_follow_up") as string,
      notes: formData.get("notes") as string,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name *</Label>
          <Input id="name" name="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="source">Source</Label>
          <Select id="source" name="source" defaultValue="website">
            <option value="website">Website</option>
            <option value="referral">Referral</option>
            <option value="social_media">Social Media</option>
            <option value="cold_call">Cold Call</option>
            <option value="walk_in">Walk-in</option>
            <option value="advertisement">Advertisement</option>
            <option value="other">Other</option>
          </Select>
        </div>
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
          <Label htmlFor="estimated_value">Estimated Value (₹)</Label>
          <Input id="estimated_value" name="estimated_value" type="number" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="next_follow_up">Next Follow-up</Label>
          <Input id="next_follow_up" name="next_follow_up" type="date" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" name="notes" rows={3} />
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Add Lead</Button>
      </div>
    </form>
  )
}
