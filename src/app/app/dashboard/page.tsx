"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DollarSign, TrendingUp, Users, UserPlus, FileText, CreditCard,
  CheckSquare, ArrowUpRight, ArrowDownRight, Plus, BarChart3,
  Receipt, Clock, AlertCircle,
} from "lucide-react"
import {
  demoDashboardStats, demoRevenueData, demoLeadPipelineData,
  demoLeads, demoInvoices, demoTasks, demoPayments
} from "@/lib/demo-data"
import { formatCurrency, formatDate } from "@/lib/utils"
import { RevenueChart } from "@/components/charts/revenue-chart"
import { PipelineChart } from "@/components/charts/pipeline-chart"

const quickActions = [
  { label: "Add Lead", href: "/app/leads?new=true", icon: UserPlus, color: "text-blue-600 bg-blue-50" },
  { label: "Add Customer", href: "/app/customers?new=true", icon: Users, color: "text-green-600 bg-green-50" },
  { label: "Create Quotation", href: "/app/quotations?new=true", icon: FileText, color: "text-purple-600 bg-purple-50" },
  { label: "Create Invoice", href: "/app/invoices?new=true", icon: Receipt, color: "text-orange-600 bg-orange-50" },
  { label: "Add Task", href: "/app/tasks?new=true", icon: CheckSquare, color: "text-cyan-600 bg-cyan-50" },
  { label: "Record Payment", href: "/app/payments?new=true", icon: CreditCard, color: "text-emerald-600 bg-emerald-50" },
]

export default function DashboardPage() {
  const stats = demoDashboardStats

  const statCards = [
    { title: "Total Revenue", value: formatCurrency(stats.totalRevenue), icon: DollarSign, change: "+12%", up: true },
    { title: "Pending Payments", value: formatCurrency(stats.pendingPayments), icon: CreditCard, change: "-5%", up: false },
    { title: "New Leads", value: stats.newLeads.toString(), icon: UserPlus, change: "+3", up: true },
    { title: "Conversion Rate", value: `${stats.conversionRate}%`, icon: TrendingUp, change: "+8%", up: true },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s your business overview.</p>
        </div>
        <div className="demo-banner">
          <Badge variant="warning" className="gap-1">
            <AlertCircle className="w-3 h-3" /> Demo Mode
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="card-interactive">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className={`text-xs font-medium flex items-center gap-1 ${stat.up ? "text-green-600" : "text-red-600"}`}>
                    {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Revenue & Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueChart data={demoRevenueData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Lead Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <PipelineChart data={demoLeadPipelineData} />
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                  <Link key={action.label} href={action.href}>
                    <div className="flex flex-col items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${action.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-medium text-center">{action.label}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Leads */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Leads</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/app/leads">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {demoLeads.slice(0, 4).map((lead) => (
                <div key={lead.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{lead.name}</p>
                    <p className="text-xs text-muted-foreground">{lead.company || lead.email}</p>
                  </div>
                  <Badge variant={lead.priority === "high" ? "destructive" : "secondary"}>
                    {lead.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Today&apos;s Tasks</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/app/tasks">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {demoTasks.map((task) => (
                <div key={task.id} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {task.due_date ? formatDate(task.due_date) : "No due date"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Invoices */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Recent Invoices</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/app/invoices">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Invoice</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Customer</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {demoInvoices.map((inv) => (
                  <tr key={inv.id} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="py-3 px-2 font-medium">{inv.invoice_number}</td>
                    <td className="py-3 px-2">{inv.customer?.name}</td>
                    <td className="py-3 px-2">{formatCurrency(inv.total)}</td>
                    <td className="py-3 px-2">
                      <Badge variant={inv.status === "paid" ? "success" : inv.status === "overdue" ? "destructive" : "secondary"}>
                        {inv.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-2 text-muted-foreground">{inv.due_date ? formatDate(inv.due_date) : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
