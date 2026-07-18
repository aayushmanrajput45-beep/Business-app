"use client"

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
import { demoInvoices, demoCustomers } from "@/lib/demo-data"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Plus, Search, Receipt, Eye, Download, Copy, CreditCard } from "lucide-react"
import type { Invoice, InvoiceStatus } from "@/types"

const statusColors: Record<InvoiceStatus, string> = {
  draft: "bg-slate-100 text-slate-800",
  sent: "bg-blue-100 text-blue-800",
  paid: "bg-green-100 text-green-800",
  partial: "bg-yellow-100 text-yellow-800",
  overdue: "bg-red-100 text-red-800",
  cancelled: "bg-slate-100 text-slate-500",
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(demoInvoices)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [showCreate, setShowCreate] = useState(false)
  const [viewing, setViewing] = useState<Invoice | null>(null)

  const filtered = invoices.filter(inv => {
    const matchSearch = inv.invoice_number.toLowerCase().includes(search.toLowerCase()) ||
      inv.customer?.name.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || inv.status === statusFilter
    return matchSearch && matchStatus
  })

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const customerId = fd.get("customer_id") as string
    const customer = demoCustomers.find(c => c.id === customerId)
    const newInvoice: Invoice = {
      id: `inv${Date.now()}`,
      business_id: "demo-business-1",
      invoice_number: `INV-2024-${String(invoices.length + 1).padStart(3, "0")}`,
      customer_id: customerId,
      quotation_id: null,
      status: "draft",
      items: [],
      subtotal: 0,
      discount: 0,
      tax_amount: 0,
      total: 0,
      paid_amount: 0,
      due_date: fd.get("due_date") as string,
      payment_terms: Number(fd.get("payment_terms")) || 30,
      notes: fd.get("notes") as string,
      terms: fd.get("terms") as string,
      place_of_supply: "Maharashtra",
      is_inter_state: false,
      created_by: "demo-user",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      customer: customer || undefined,
    }
    setInvoices([newInvoice, ...invoices])
    setShowCreate(false)
  }

  const totalOutstanding = invoices.filter(i => i.status !== "paid" && i.status !== "cancelled")
    .reduce((sum, i) => sum + (i.total - i.paid_amount), 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Invoices</h1>
          <p className="text-muted-foreground">
            {invoices.length} invoices • {formatCurrency(totalOutstanding)} outstanding
          </p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" /> Create Invoice
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search invoices..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-40">
          <option value="">All Status</option>
          <option value="draft">Draft</option>
          <option value="sent">Sent</option>
          <option value="paid">Paid</option>
          <option value="partial">Partial</option>
          <option value="overdue">Overdue</option>
        </Select>
      </div>

      {viewing ? (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <CardTitle>{viewing.invoice_number}</CardTitle>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[viewing.status]}`}>{viewing.status}</span>
                </div>
                <p className="text-sm text-muted-foreground">{viewing.customer?.name} • Created {formatDate(viewing.created_at)}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" /> PDF</Button>
                <Button variant="outline" size="sm"><CreditCard className="w-4 h-4 mr-1" /> Record Payment</Button>
                <Button variant="ghost" size="sm" onClick={() => setViewing(null)}>← Back</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-sm">
              <div className="p-3 rounded-lg bg-muted">
                <p className="text-muted-foreground text-xs">Total</p>
                <p className="font-bold text-lg">{formatCurrency(viewing.total)}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <p className="text-muted-foreground text-xs">Paid</p>
                <p className="font-bold text-lg text-green-600">{formatCurrency(viewing.paid_amount)}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <p className="text-muted-foreground text-xs">Due</p>
                <p className="font-bold text-lg">{viewing.due_date ? formatDate(viewing.due_date) : "-"}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted">
                <p className="text-muted-foreground text-xs">Balance</p>
                <p className="font-bold text-lg text-orange-600">{formatCurrency(viewing.total - viewing.paid_amount)}</p>
              </div>
            </div>

            <div className="mb-6 text-sm">
              <p className="font-medium mb-1">Bill To:</p>
              <p>{viewing.customer?.name}</p>
              {viewing.customer?.company && <p>{viewing.customer.company}</p>}
              {viewing.customer?.email && <p className="text-muted-foreground">{viewing.customer.email}</p>}
              {viewing.customer?.gstin && <p className="text-muted-foreground">GSTIN: {viewing.customer.gstin}</p>}
            </div>

            {viewing.notes && <div className="p-3 rounded bg-muted"><p className="text-sm text-muted-foreground">{viewing.notes}</p></div>}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Receipt className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No invoices found</h3>
                <p className="text-sm text-muted-foreground mb-4">Create your first invoice</p>
                <Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4 mr-2" /> Create Invoice</Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Paid</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell className="font-medium">{inv.invoice_number}</TableCell>
                      <TableCell>{inv.customer?.name}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[inv.status]}`}>{inv.status}</span>
                      </TableCell>
                      <TableCell className="font-medium">{formatCurrency(inv.total)}</TableCell>
                      <TableCell>{formatCurrency(inv.paid_amount)}</TableCell>
                      <TableCell className="text-muted-foreground">{inv.due_date ? formatDate(inv.due_date) : "-"}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => setViewing(inv)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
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
            <DialogTitle>Create Invoice</DialogTitle>
            <DialogDescription>Create a new invoice for your customer.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="customer_id">Customer *</Label>
              <Select id="customer_id" name="customer_id" required>
                <option value="">Select customer...</option>
                {demoCustomers.map(c => (
                  <option key={c.id} value={c.id}>{c.name} {c.company ? `(${c.company})` : ""}</option>
                ))}
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="due_date">Due Date</Label>
                <Input id="due_date" name="due_date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="payment_terms">Payment Terms (days)</Label>
                <Input id="payment_terms" name="payment_terms" type="number" defaultValue={30} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" name="notes" rows={2} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="terms">Terms & Conditions</Label>
              <Textarea id="terms" name="terms" rows={2} />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button type="submit">Create Invoice</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
