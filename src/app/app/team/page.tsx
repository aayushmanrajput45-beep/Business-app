"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { USER_ROLES } from "@/config"
import { Plus, UserCog, Mail, Shield, Trash2 } from "lucide-react"

interface TeamMember {
  id: string
  name: string
  email: string
  role: string
  status: "active" | "invited" | "inactive"
  avatar?: string
  joined_at?: string
}

const demoTeam: TeamMember[] = [
  { id: "tm1", name: "Demo User (You)", email: "demo@businessos.app", role: "owner", status: "active" },
  { id: "tm2", name: "Rahul Sharma", email: "rahul@example.com", role: "sales", status: "active" },
  { id: "tm3", name: "Meera Patel", email: "meera@example.com", role: "accountant", status: "invited" },
]

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>(demoTeam)
  const [showInvite, setShowInvite] = useState(false)

  const handleInvite = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const newMember: TeamMember = {
      id: `tm${Date.now()}`,
      name: fd.get("name") as string,
      email: fd.get("email") as string,
      role: fd.get("role") as string,
      status: "invited",
    }
    setTeam([...team, newMember])
    setShowInvite(false)
  }

  const statusColors = {
    active: "bg-green-100 text-green-800",
    invited: "bg-yellow-100 text-yellow-800",
    inactive: "bg-slate-100 text-slate-500",
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Team</h1>
          <p className="text-muted-foreground">{team.length} team members</p>
        </div>
        <Button onClick={() => setShowInvite(true)}>
          <Plus className="w-4 h-4 mr-2" /> Invite Member
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {team.map((member) => (
          <Card key={member.id} className="card-interactive">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                    {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>
                </div>
                {member.role !== "owner" && (
                  <Button variant="ghost" size="icon" onClick={() => setTeam(team.filter(t => t.id !== member.id))}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                )}
              </div>
              <div className="flex items-center gap-2 mt-4">
                <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[member.status]}`}>
                  {member.status}
                </span>
                <Badge variant="outline" className="text-xs capitalize">{member.role}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Roles Reference */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="w-4 h-4" /> Role Permissions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {USER_ROLES.map((role) => (
              <div key={role.id} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="font-medium text-sm">{role.label}</p>
                  <p className="text-xs text-muted-foreground">{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={showInvite} onOpenChange={setShowInvite}>
        <DialogContent onClose={() => setShowInvite(false)}>
          <DialogHeader>
            <DialogTitle>Invite Team Member</DialogTitle>
            <DialogDescription>Send an invitation to join your workspace.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleInvite} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select id="role" name="role" defaultValue="employee">
                {USER_ROLES.filter(r => r.id !== "owner").map((role) => (
                  <option key={role.id} value={role.id}>{role.label} — {role.description}</option>
                ))}
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowInvite(false)}>Cancel</Button>
              <Button type="submit">
                <Mail className="w-4 h-4 mr-2" /> Send Invite
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
