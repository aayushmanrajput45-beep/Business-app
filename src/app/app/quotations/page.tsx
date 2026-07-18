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
import { formatCurrency, formatDate } from "@/lib/utils"
import { demoCustomers, demoProducts } from "@/lib/demo-data"
import { Plus, Search, FileText, Eye, Copy, Download } from "lucide-react"

interface QuotationData {
  id: string
  quotation_number: string
  customer_id: string
  status: string
  items: { description: string; quantity: number; unit_price: number; discount: number; tax_rate: number; amount: number }[]
  subtotal: number
  discount: number
  tax_amount: number
  total: number
  notes: string
  terms: string
  valid_until: string
  created_at: string
  customer_name: string
}

const statusColors: Record<string, string> = {
  draft: "bg-slate-100 text-slate-800",
  sent: "bg-blue-100 text-blue-800",
  viewed: "bg-cyan-100 text-cyan-800",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  expired: "bg-orange-100 text-orange-800",
}

const initialQuotations: QuotationData[] = [
  {
    id: "q1", quotation_number: "QT-2024-001", customer_id: "c1", status: "accepted",
    items: [
      { description: "Complete house wiring", quantity: 1, unit_price: 35000, discount: 0, tax_rate: 18, amount: 41300 },
      { description: "MCB Panel Installation", quantity: 1, unit_price: 4500, discount: 0, tax_rate: 18, amount: 5310 },
    ],
    subtotal: 39500, discount: 0, tax_amount: 7110, total: 46610,
    notes: "Thank you for choosing us!", terms: "50% advance, balance on completion",
    valid_until: "2024-08-15", created_at: "2024-07-01T00:00:00Z", customer_name: "Rajesh Kumar",
  },
  {
    id: "q2", quotation_number: "QT-2024-002", customer_id: "c4", status: "sent",
    items: [
      { description: "Shop electrical setup", quantity: 1, unit_price: 85000, discount: 5000, tax_rate: 18, amount: 94390 },
    ],
    subtotal: 85000, discount: 5000, tax_amount: 14390, total: 94390,
    notes: "", terms: "Payment before work begins",
    valid_until: "2024-08-01", created_at: "2024-07-10T00:00:00Z", customer_name: "Sneha Reddy",
  },
  {
    id: "q3", quotation_number: "QT-2024-003", customer_id: "c2", status: "draft",
    items: [
      { description: "Home rewiring", quantity: 1, unit_price: 25000, discount: 0, tax_rate: 18, amount: 29500 },
    ],
    subtotal: 25000, discount: 0, tax_amount: 4500, total: 29500,
    notes: "", terms: "", valid_until: "2024-08-10", created_at: "2024-07-15T00:00:00Z", customer_name: "Priya Sharma",
  },
]

export default function QuotationsPage() {
  const [quotations, setQuotations] = useState<QuotationData[]>(initialQuotations)
  const [search, setSearch] = useState("")
  const [showCreate, setShowCreate] = useState(false)
  const [viewing, setViewing] = useState<QuotationData | null>(null)

  const filtered = quotations.filter(q =>
    q.quotation_number.toLowerCase().includes(search.toLowerCase()) ||
    q.customer_name.toLowerCase().includes(search.toLowerCase())
  )

  const handleCreate = (data: Partial<QuotationData>) => {
    const newQ: QuotationData = {
      id: `q${Date.now()}`,
      quotation_number: `QT-2024-${String(quotations.length + 1).padStart(3, "0")}`,
      customer_id: data.customer_id || "",
      status: "draft",
      items: data.items || [],
      subtotal: data.subtotal || 0,
      discount: data.discount || 0,
      tax_amount: data.tax_amount || 0,
      total: data.total || 0,
      notes: data.notes || "",
      terms: data.terms || "",
      valid_until: data.valid_until || "",
      created_at: new Date().toISOString(),
      customer_name: data.customer_name || "",
    }
    setQuotations([newQ, ...quotations])
    setShowCreate(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Quotations</h1>
          <p className="text-muted-foreground">Create and manage quotations for your customers.</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" /> Create Quotation
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search quotations..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {viewing ? (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{viewing.quotation_number}</CardTitle>
                <p className="text-sm text-muted-foreground">{viewing.customer_name} • {formatDate(viewing.created_at)}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" /> PDF</Button>
                <Button variant="outline" size="sm"><Copy className="w-4 h-4 mr-1" /> Duplicate</Button>
                <Button variant="ghost" size="sm" onClick={() => setViewing(null)}>← Back</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
              <div><span className="text-muted-foreground">Status:</span> <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[viewing.status]}`}>{viewing.status}</span></div>
              <div><span className="text-muted-foreground">Valid Until:</span> {viewing.valid_until ? formatDate(viewing.valid_until) : "-"}</div>
              <div><span className="text-muted-foreground">Created:</span> {formatDate(viewing.created_at)}</div>
            </div>

            <table className="w-full text-sm mb-6">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 font-medium">Description</th>
                  <th className="text-right py-2 font-medium">Qty</th>
                  <th className="text-right py-2 font-medium">Price</th>
                  <th className="text-right py-2 font-medium">Tax</th>
                  <th className="text-right py-2 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {viewing.items.map((item, i) => (
                  <tr key={i} className="border-b">
                    <td className="py-2">{item.description}</td>
                    <td className="py-2 text-right">{item.quantity}</td>
                    <td className="py-2 text-right">{formatCurrency(item.unit_price)}</td>
                    <td className="py-2 text-right">{item.tax_rate}%</td>
                    <td className="py-2 text-right font-medium">{formatCurrency(item.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end">
              <div className="w-64 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatCurrency(viewing.subtotal)}</span></div>
                {viewing.discount > 0 && <div className="flex justify-between"><span className="text-muted-foreground">Discount</span><span>-{formatCurrency(viewing.discount)}</span></div>}
                <div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span>{formatCurrency(viewing.tax_amount)}</span></div>
                <div className="flex justify-between font-bold text-base border-t pt-2"><span>Total</span><span>{formatCurrency(viewing.total)}</span></div>
              </div>
            </div>

            {viewing.notes && <div className="mt-6 p-3 rounded bg-muted"><p className="text-sm text-muted-foreground">{viewing.notes}</p></div>}
            {viewing.terms && <div className="mt-3 p-3 rounded bg-muted"><p className="text-xs text-muted-foreground">Terms: {viewing.terms}</p></div>}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <FileText className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No quotations yet</h3>
                <p className="text-sm text-muted-foreground mb-4">Create your first quotation</p>
                <Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4 mr-2" /> Create</Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Valid Until</TableHead>
                    <TableHead className="w-16"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((q) => (
                    <TableRow key={q.id}>
                      <TableCell className="font-medium">{q.quotation_number}</TableCell>
                      <TableCell>{q.customer_name}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[q.status]}`}>{q.status}</span>
                      </TableCell>
                      <TableCell className="font-medium">{formatCurrency(q.total)}</TableCell>
                      <TableCell className="text-muted-foreground">{formatDate(q.created_at)}</TableCell>
                      <TableCell className="text-muted-foreground">{q.valid_until ? formatDate(q.valid_until) : "-"}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => setViewing(q)}>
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
            <DialogTitle>Create Quotation</DialogTitle>
            <DialogDescription>Create a new quotation for your customer.</DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => {
            e.preventDefault()
            const fd = new FormData(e.currentTarget)
            const customerId = fd.get("customer_id") as string
            const customer = demoCustomers.find(c => c.id === customerId)
            handleCreate({
              customer_id: customerId,
              customer_name: customer?.name || "",
              notes: fd.get("notes") as string,
              terms: fd.get("terms") as string,
              valid_until: fd.get("valid_until") as string,
              items: [],
              subtotal: 0, discount: 0, tax_amount: 0, total: 0,
            })
          }} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="customer_id">Customer *</Label>
              <Select id="customer_id" name="customer_id" required>
                <option value="">Select customer...</option>
                {demoCustomers.map(c => (
                  <option key={c.id} value={c.id}>{c.name} {c.company ? `(${c.company})` : ""}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="valid_until">Valid Until</Label>
              <Input id="valid_until" name="valid_until" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" name="notes" rows={2} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="terms">Terms & Conditions</Label>
              <Textarea id="terms" name="terms" rows={2} />
            </div>
            <p className="text-xs text-muted-foreground">After creation, you can add line items to the quotation.</p>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button type="submit">Create Quotation</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
