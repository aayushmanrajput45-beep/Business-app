import { describe, it, expect } from "vitest"
import {
  demoBusiness, demoCustomers, demoLeads, demoProducts,
  demoInvoices, demoPayments, demoTasks, demoExpenses,
  demoNotifications, demoDashboardStats, demoRevenueData,
  demoLeadPipelineData,
} from "@/lib/demo-data"

describe("Demo Data", () => {
  it("has a valid demo business", () => {
    expect(demoBusiness.id).toBeTruthy()
    expect(demoBusiness.name).toBeTruthy()
    expect(demoBusiness.category).toBe("service")
    expect(demoBusiness.currency).toBe("INR")
    expect(demoBusiness.onboarding_completed).toBe(true)
  })

  it("has multiple customers", () => {
    expect(demoCustomers.length).toBeGreaterThan(0)
    demoCustomers.forEach((c) => {
      expect(c.id).toBeTruthy()
      expect(c.name).toBeTruthy()
      expect(c.business_id).toBe("demo-business-1")
      expect(["individual", "business", "government"]).toContain(c.type)
    })
  })

  it("has leads with valid statuses", () => {
    expect(demoLeads.length).toBeGreaterThan(0)
    const validStatuses = ["new", "contacted", "qualified", "proposal", "negotiation", "won", "lost"]
    demoLeads.forEach((l) => {
      expect(l.id).toBeTruthy()
      expect(l.name).toBeTruthy()
      expect(validStatuses).toContain(l.status)
    })
  })

  it("has products and services", () => {
    expect(demoProducts.length).toBeGreaterThan(0)
    demoProducts.forEach((p) => {
      expect(p.id).toBeTruthy()
      expect(p.name).toBeTruthy()
      expect(["product", "service"]).toContain(p.type)
      expect(p.price).toBeGreaterThanOrEqual(0)
    })
  })

  it("has invoices with valid statuses", () => {
    expect(demoInvoices.length).toBeGreaterThan(0)
    const validStatuses = ["draft", "sent", "paid", "partial", "overdue", "cancelled"]
    demoInvoices.forEach((inv) => {
      expect(inv.id).toBeTruthy()
      expect(inv.invoice_number).toBeTruthy()
      expect(validStatuses).toContain(inv.status)
      expect(inv.total).toBeGreaterThan(0)
    })
  })

  it("has payments", () => {
    expect(demoPayments.length).toBeGreaterThan(0)
    demoPayments.forEach((p) => {
      expect(p.id).toBeTruthy()
      expect(p.amount).toBeGreaterThan(0)
    })
  })

  it("has tasks", () => {
    expect(demoTasks.length).toBeGreaterThan(0)
    demoTasks.forEach((t) => {
      expect(t.id).toBeTruthy()
      expect(t.title).toBeTruthy()
      expect(["todo", "in_progress", "review", "done", "cancelled"]).toContain(t.status)
    })
  })

  it("has expenses", () => {
    expect(demoExpenses.length).toBeGreaterThan(0)
    demoExpenses.forEach((e) => {
      expect(e.id).toBeTruthy()
      expect(e.amount).toBeGreaterThan(0)
      expect(e.category).toBeTruthy()
    })
  })

  it("has notifications", () => {
    expect(demoNotifications.length).toBeGreaterThan(0)
    demoNotifications.forEach((n) => {
      expect(n.id).toBeTruthy()
      expect(n.title).toBeTruthy()
      expect(n.message).toBeTruthy()
    })
  })

  it("has valid dashboard stats", () => {
    expect(demoDashboardStats.totalRevenue).toBeGreaterThan(0)
    expect(demoDashboardStats.conversionRate).toBeGreaterThanOrEqual(0)
    expect(demoDashboardStats.conversionRate).toBeLessThanOrEqual(100)
  })

  it("has revenue chart data", () => {
    expect(demoRevenueData.length).toBeGreaterThan(0)
    demoRevenueData.forEach((d) => {
      expect(d.month).toBeTruthy()
      expect(d.revenue).toBeGreaterThanOrEqual(0)
      expect(d.expenses).toBeGreaterThanOrEqual(0)
    })
  })

  it("has pipeline chart data", () => {
    expect(demoLeadPipelineData.length).toBeGreaterThan(0)
    demoLeadPipelineData.forEach((d) => {
      expect(d.stage).toBeTruthy()
      expect(d.count).toBeGreaterThanOrEqual(0)
    })
  })
})
