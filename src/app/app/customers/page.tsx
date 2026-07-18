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
import { demoCustomers } from "@/lib/demo-data"
import { formatDate } from "@/lib/utils"
import { Plus, Search, Trash2, Users, Mail, Phone, Building2 } from "lucide-react"
import type { Customer, CustomerType } from "@/types"

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(demoCustomers)
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [showCreate, setShowCreate] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const filtered = customers.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase()) ||
      c.company?.toLowerCase().includes(search.toLowerCase()) ||
      c.phone?.includes(search)
    const matchType = !typeFilter || c.type === typeFilter
    return matchSearch && matchType
  })

  const handleCreate = (data: Partial<Customer>) => {
    const newCustomer: Customer = {
      id: `c${Date.now()}`,
      business_id: "demo-business-1",
      name: data.name || "",
      email: data.email || null,
      phone: data.phone || null,
      company: data.company || null,
      gstin: data.gstin || null,
      type: (data.type as CustomerType) || "individual",
      address: data.address || null,
      city: data.city || null,
      state: data.state || null,
      pincode: data.pincode || null,
      tags: [],
      notes: data.notes || null,
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    setCustomers([newCustomer, ...customers])
    setShowCreate(false)
  }

  const handleDelete = (id: string) => {
    setCustomers(customers.filter(c => c.id !== id))
    setSelectedCustomer(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-muted-foreground">{customers.length} customers in your database.</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add Customer
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="w-full sm:w-40">
          <option value="">All Types</option>
          <option value="individual">Individual</option>
          <option value="business">Business</option>
          <option value="government">Government</option>
        </Select>
      </div>

      {selectedCustomer ? (
        <Card>
          <CardContent className="p-6">
            <Button variant="ghost" size="sm" className="mb-4" onClick={() => setSelectedCustomer(null)}>
              ← Back to list
            </Button>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h2 className="text-xl font-bold">{selectedCustomer.name}</h2>
                {selectedCustomer.company && (
                  <p className="text-muted-foreground flex items-center gap-1 mt-1">
                    <Building2 className="w-4 h-4" /> {selectedCustomer.company}
                  </p>
                )}
                <div className="mt-4 space-y-2">
                  {selectedCustomer.email && (
                    <p className="text-sm flex items-center gap-2"><Mail className="w-4 h-4 text-muted-foreground" /> {selectedCustomer.email}</p>
                  )}
                  {selectedCustomer.phone && (
                    <p className="text-sm flex items-center gap-2"><Phone className="w-4 h-4 text-muted-foreground" /> {selectedCustomer.phone}</p>
                  )}
                  {selectedCustomer.gstin && (
                    <p className="text-sm"><span className="text-muted-foreground">GSTIN:</span> {selectedCustomer.gstin}</p>
                  )}
                </div>
                {selectedCustomer.notes && (
                  <div className="mt-4 p-3 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground">{selectedCustomer.notes}</p>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <Badge variant={selectedCustomer.type === "business" ? "default" : "secondary"}>
                  {selectedCustomer.type}
                </Badge>
                <Button variant="outline" size="sm" onClick={() => handleDelete(selectedCustomer.id)}>
                  <Trash2 className="w-4 h-4 mr-2 text-destructive" /> Archive
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Users className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No customers found</h3>
                <p className="text-sm text-muted-foreground mb-4">Add your first customer to get started</p>
                <Button onClick={() => setShowCreate(true)}>
                  <Plus className="w-4 h-4 mr-2" /> Add Customer
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Added</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((customer) => (
                    <TableRow key={customer.id} className="cursor-pointer" onClick={() => setSelectedCustomer(customer)}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{customer.name}</p>
                          {customer.email && <p className="text-xs text-muted-foreground">{customer.email}</p>}
                        </div>
                      </TableCell>
                      <TableCell>{customer.company || "-"}</TableCell>
                      <TableCell><Badge variant="secondary">{customer.type}</Badge></TableCell>
                      <TableCell>{customer.phone || "-"}</TableCell>
                      <TableCell>{customer.city || "-"}</TableCell>
                      <TableCell className="text-muted-foreground">{formatDate(customer.created_at)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent onClose={() => setShowCreate(false)}>
          <DialogHeader>
            <DialogTitle>Add New Customer</DialogTitle>
            <DialogDescription>Add a new customer to your business database.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            handleCreate({
              name: fd.get("name") as string,
              email: fd.get("email") as string,
              phone: fd.get("phone") as string,
              company: fd.get("company") as string,
              gstin: fd.get("gstin") as string,
              type: fd.get("type") as CustomerType,
              address: fd.get("address") as string,
              city: fd.get("city") as string,
              state: fd.get("state") as string,
              pincode: fd.get("pincode") as string,
              notes: fd.get("notes") as string,
            })
          }} className="space-y-4">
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
                <Label htmlFor="gstin">GSTIN</Label>
                <Input id="gstin" name="gstin" placeholder="Optional" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Customer Type</Label>
                <Select id="type" name="type" defaultValue="individual">
                  <option value="individual">Individual</option>
                  <option value="business">Business</option>
                  <option value="government">Government</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" name="city" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" name="state" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" name="address" rows={2} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" name="notes" rows={2} />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button type="submit">Add Customer</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
