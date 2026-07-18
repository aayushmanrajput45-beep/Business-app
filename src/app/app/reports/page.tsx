"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select } from "@/components/ui/select"
import { demoRevenueData, demoDashboardStats, demoLeads, demoInvoices, demoExpenses } from "@/lib/demo-data"
import { formatCurrency } from "@/lib/utils"
import { RevenueChart } from "@/components/charts/revenue-chart"
import { BarChart3, TrendingUp, Users, FileText, Download } from "lucide-react"

export default function ReportsPage() {
  const [period, setPeriod] = useState("this_year")

  const totalRevenue = demoRevenueData.reduce((sum, d) => sum + d.revenue, 0)
  const totalExpenses = demoRevenueData.reduce((sum, d) => sum + d.expenses, 0)
  const profit = totalRevenue - totalExpenses
  const profitMargin = totalRevenue > 0 ? ((profit / totalRevenue) * 100).toFixed(1) : "0"

  const reportCards = [
    { title: "Total Revenue", value: formatCurrency(totalRevenue), icon: TrendingUp, color: "text-green-600" },
    { title: "Total Expenses", value: formatCurrency(totalExpenses), icon: BarChart3, color: "text-red-600" },
    { title: "Net Profit", value: formatCurrency(profit), icon: TrendingUp, color: "text-blue-600" },
    { title: "Profit Margin", value: `${profitMargin}%`, icon: BarChart3, color: "text-purple-600" },
  ]

  const leadsByStatus = {
    new: demoLeads.filter(l => l.status === "new").length,
    contacted: demoLeads.filter(l => l.status === "contacted").length,
    qualified: demoLeads.filter(l => l.status === "qualified").length,
    proposal: demoLeads.filter(l => l.status === "proposal").length,
    won: demoLeads.filter(l => l.status === "won").length,
    lost: demoLeads.filter(l => l.status === "lost").length,
  }

  const invoicesByStatus = {
    paid: demoInvoices.filter(i => i.status === "paid").length,
    sent: demoInvoices.filter(i => i.status === "sent").length,
    overdue: demoInvoices.filter(i => i.status === "overdue").length,
    draft: demoInvoices.filter(i => i.status === "draft").length,
  }

  const expenseByCategory = demoExpenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-muted-foreground">Business performance analytics and insights.</p>
        </div>
        <div className="flex gap-2">
          <Select value={period} onChange={(e) => setPeriod(e.target.value)} className="w-40">
            <option value="this_month">This Month</option>
            <option value="this_quarter">This Quarter</option>
            <option value="this_year">This Year</option>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" /> Export CSV
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportCards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.title}>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`w-4 h-4 ${card.color}`} />
                  <span className="text-sm text-muted-foreground">{card.title}</span>
                </div>
                <p className="text-2xl font-bold">{card.value}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Revenue vs Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={demoRevenueData} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Leads Report */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="w-4 h-4" /> Lead Pipeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(leadsByStatus).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <span className="text-sm capitalize">{status}</span>
                  <span className="text-sm font-medium">{count}</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2">
                <div className="flex items-center justify-between font-medium">
                  <span className="text-sm">Total</span>
                  <span className="text-sm">{demoLeads.length}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Invoice Status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="w-4 h-4" /> Invoice Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(invoicesByStatus).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <span className="text-sm capitalize">{status}</span>
                  <span className="text-sm font-medium">{count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Expense Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(expenseByCategory).map(([category, amount]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm">{category}</span>
                  <span className="text-sm font-medium">{formatCurrency(amount)}</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2">
                <div className="flex items-center justify-between font-medium">
                  <span className="text-sm">Total</span>
                  <span className="text-sm">{formatCurrency(totalExpenses)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
