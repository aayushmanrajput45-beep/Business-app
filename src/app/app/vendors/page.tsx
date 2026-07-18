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
import { formatDate } from "@/lib/utils"
import { Plus, Search, Truck, Trash2, Mail, Phone } from "lucide-react"
import type { Vendor } from "@/types"

const initialVendors: Vendor[] = [
  { id: "v1", business_id: "demo-business-1", name: "Electro Suppliers", email: "sales@electro.demo", phone: "+91 98765 10001", company: "Electro Suppliers Pvt Ltd", gstin: "27AABCE1234A1ZP", address: "Industrial Area, Pune", notes: "Main wiring material supplier", status: "active", created_at: "2024-01-20T00:00:00Z", updated_at: "2024-01-20T00:00:00Z" },
  { id: "v2", business_id: "demo-business-1", name: "Tool Hub", email: "info@toolhub.demo", phone: "+91 98765 10002", company: "Tool Hub India", gstin: null, address: "Market Yard, Pune", notes: "Tools and equipment", status: "active", created_at: "2024-02-15T00:00:00Z", updated_at: "2024-02-15T00:00:00Z" },
  { id: "v3", business_id: "demo-business-1", name: "Light World", email: "orders@lightworld.demo", phone: "+91 98765 10003", company: null, gstin: null, address: null, notes: "LED lights and fixtures", status: "active", created_at: "2024-03-01T00:00:00Z", updated_at: "2024-03-01T00:00:00Z" },
]

export default function VendorsPage() {
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors)
  const [search, setSearch] = useState("")
  const [showCreate, setShowCreate] = useState(false)

  const filtered = vendors.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.company?.toLowerCase().includes(search.toLowerCase()) ||
    v.email?.toLowerCase().includes(search.toLowerCase())
  )

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const newVendor: Vendor = {
      id: `v${Date.now()}`,
      business_id: "demo-business-1",
      name: fd.get("name") as string,
      email: fd.get("email") as string,
      phone: fd.get("phone") as string,
      company: fd.get("company") as string,
      gstin: fd.get("gstin") as string,
      address: fd.get("address") as string,
      notes: fd.get("notes") as string,
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    setVendors([newVendor, ...vendors])
    setShowCreate(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Vendors</h1>
          <p className="text-muted-foreground">{vendors.length} vendors in your network.</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add Vendor
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search vendors..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      <Card>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Truck className="w-12 h-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No vendors found</h3>
              <p className="text-sm text-muted-foreground mb-4">Add your first vendor</p>
              <Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4 mr-2" /> Add Vendor</Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>GSTIN</TableHead>
                  <TableHead>Added</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((vendor) => (
                  <TableRow key={vendor.id}>
                    <TableCell className="font-medium">{vendor.name}</TableCell>
                    <TableCell>{vendor.company || "-"}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {vendor.email && <p className="text-xs flex items-center gap-1"><Mail className="w-3 h-3" /> {vendor.email}</p>}
                        {vendor.phone && <p className="text-xs flex items-center gap-1"><Phone className="w-3 h-3" /> {vendor.phone}</p>}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{vendor.gstin || "-"}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(vendor.created_at)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => setVendors(vendors.filter(v => v.id !== vendor.id))}>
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
            <DialogTitle>Add Vendor</DialogTitle>
            <DialogDescription>Add a new vendor or supplier to your network.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input id="name" name="name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" name="company" />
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
                <Label htmlFor="gstin">GSTIN</Label>
                <Input id="gstin" name="gstin" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" name="address" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" name="notes" rows={2} />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button type="submit">Add Vendor</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
