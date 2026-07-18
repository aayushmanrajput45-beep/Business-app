import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, AlertCircle } from "lucide-react"
import { demoDashboardStats, demoCustomers, demoLeads, demoInvoices } from "@/lib/demo-data"
import { formatCurrency } from "@/lib/utils"

export default function DemoPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">Business OS</Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild><Link href="/login">Sign In</Link></Button>
            <Button size="sm" asChild><Link href="/register">Start Free</Link></Button>
          </div>
        </div>
      </header>

      <main className="container py-20">
        <div className="text-center mb-8">
          <Badge variant="warning" className="mb-4 gap-1"><AlertCircle className="w-3 h-3" /> Demo Mode</Badge>
          <h1 className="text-4xl font-bold mb-4">Explore Business OS</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            See how Business OS works with a pre-populated demo workspace. All data is sample data for demonstration.
          </p>
          <Button size="lg" asChild>
            <Link href="/app/dashboard">
              Open Demo Dashboard <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Preview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold">{formatCurrency(demoDashboardStats.totalRevenue)}</p>
              <p className="text-xs text-muted-foreground">Revenue</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold">{demoCustomers.length}</p>
              <p className="text-xs text-muted-foreground">Customers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold">{demoLeads.length}</p>
              <p className="text-xs text-muted-foreground">Active Leads</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold">{demoInvoices.length}</p>
              <p className="text-xs text-muted-foreground">Invoices</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            The demo includes sample customers, leads, quotations, invoices, payments, tasks, and projects.
          </p>
        </div>
      </main>
    </div>
  )
}
