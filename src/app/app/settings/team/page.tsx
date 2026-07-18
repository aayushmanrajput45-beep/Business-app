"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, UserPlus, Trash2 } from "lucide-react"
import { useState } from "react"

const teamMembers = [
  { id: "1", name: "Demo User", email: "demo@businessos.app", role: "Owner", status: "active" },
  { id: "2", name: "Rahul Sharma", email: "rahul@example.com", role: "Sales", status: "active" },
  { id: "3", name: "Meera Patel", email: "meera@example.com", role: "Accountant", status: "invited" },
]

export default function SettingsTeamPage() {
  const [members, setMembers] = useState(teamMembers)

  const roles = ["Owner", "Admin", "Manager", "Sales", "Accountant", "Employee", "Viewer"]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Users className="w-6 h-6" /> Team Management
        </h1>
        <p className="text-muted-foreground">Manage team members and their roles.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>{members.length} members in your workspace.</CardDescription>
            </div>
            <Button>
              <UserPlus className="w-4 h-4 mr-2" />
              Invite Member
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={member.status === "active" ? "success" : "secondary"}>
                    {member.status}
                  </Badge>
                  <select className="text-sm border rounded px-2 py-1" defaultValue={member.role}>
                    {roles.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                  {member.role !== "Owner" && (
                    <Button variant="ghost" size="icon" onClick={() => setMembers(members.filter(m => m.id !== member.id))}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Role Permissions</CardTitle>
          <CardDescription>Overview of what each role can access.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="grid grid-cols-[200px_1fr] gap-4 text-sm">
              <div className="font-medium">Owner</div>
              <div className="text-muted-foreground">Full access to all features and settings</div>
            </div>
            <div className="grid grid-cols-[200px_1fr] gap-4 text-sm">
              <div className="font-medium">Admin</div>
              <div className="text-muted-foreground">Can manage team, settings, and all data</div>
            </div>
            <div className="grid grid-cols-[200px_1fr] gap-4 text-sm">
              <div className="font-medium">Manager</div>
              <div className="text-muted-foreground">Can manage team members and view reports</div>
            </div>
            <div className="grid grid-cols-[200px_1fr] gap-4 text-sm">
              <div className="font-medium">Sales</div>
              <div className="text-muted-foreground">Can manage leads, customers, and quotations</div>
            </div>
            <div className="grid grid-cols-[200px_1fr] gap-4 text-sm">
              <div className="font-medium">Accountant</div>
              <div className="text-muted-foreground">Can manage invoices, payments, and expenses</div>
            </div>
            <div className="grid grid-cols-[200px_1fr] gap-4 text-sm">
              <div className="font-medium">Employee</div>
              <div className="text-muted-foreground">Can view assigned tasks and basic data</div>
            </div>
            <div className="grid grid-cols-[200px_1fr] gap-4 text-sm">
              <div className="font-medium">Viewer</div>
              <div className="text-muted-foreground">Read-only access to all data</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
