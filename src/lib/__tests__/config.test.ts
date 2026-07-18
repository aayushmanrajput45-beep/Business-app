import { describe, it, expect } from "vitest"
import { BUSINESS_CATEGORIES, MODULES, USER_ROLES, PIPELINE_STAGES_BY_CATEGORY } from "@/config"

describe("BUSINESS_CATEGORIES", () => {
  it("has 12 categories", () => {
    expect(BUSINESS_CATEGORIES.length).toBe(12)
  })

  it("each category has required fields", () => {
    BUSINESS_CATEGORIES.forEach((cat) => {
      expect(cat.id).toBeTruthy()
      expect(cat.label).toBeTruthy()
      expect(cat.description).toBeTruthy()
      expect(cat.icon).toBeTruthy()
      expect(cat.accent).toBeTruthy()
      expect(cat.pipelineStages.length).toBeGreaterThan(0)
      expect(cat.suggestedModules.length).toBeGreaterThan(0)
    })
  })

  it("includes expected categories", () => {
    const ids = BUSINESS_CATEGORIES.map(c => c.id)
    expect(ids).toContain("service")
    expect(ids).toContain("retail")
    expect(ids).toContain("construction")
    expect(ids).toContain("education")
    expect(ids).toContain("salon")
    expect(ids).toContain("restaurant")
    expect(ids).toContain("real_estate")
    expect(ids).toContain("other")
  })
})

describe("MODULES", () => {
  it("has all required modules", () => {
    const ids = MODULES.map(m => m.id)
    expect(ids).toContain("leads")
    expect(ids).toContain("customers")
    expect(ids).toContain("products")
    expect(ids).toContain("quotations")
    expect(ids).toContain("invoices")
    expect(ids).toContain("payments")
    expect(ids).toContain("expenses")
    expect(ids).toContain("vendors")
    expect(ids).toContain("tasks")
    expect(ids).toContain("projects")
    expect(ids).toContain("calendar")
    expect(ids).toContain("team")
    expect(ids).toContain("reports")
    expect(ids).toContain("files")
  })

  it("each module has label, icon, and description", () => {
    MODULES.forEach((mod) => {
      expect(mod.label).toBeTruthy()
      expect(mod.icon).toBeTruthy()
      expect(mod.description).toBeTruthy()
    })
  })
})

describe("USER_ROLES", () => {
  it("has 7 roles", () => {
    expect(USER_ROLES.length).toBe(7)
  })

  it("includes all required roles", () => {
    const ids = USER_ROLES.map(r => r.id)
    expect(ids).toContain("owner")
    expect(ids).toContain("admin")
    expect(ids).toContain("manager")
    expect(ids).toContain("sales")
    expect(ids).toContain("accountant")
    expect(ids).toContain("employee")
    expect(ids).toContain("viewer")
  })
})

describe("PIPELINE_STAGES_BY_CATEGORY", () => {
  it("has stages for all categories", () => {
    const categories = ["service", "agency", "retail", "construction", "education", "manufacturing", "salon", "restaurant", "real_estate", "repair", "photography", "other"]
    categories.forEach((cat) => {
      expect(PIPELINE_STAGES_BY_CATEGORY[cat as keyof typeof PIPELINE_STAGES_BY_CATEGORY]).toBeDefined()
      expect(PIPELINE_STAGES_BY_CATEGORY[cat as keyof typeof PIPELINE_STAGES_BY_CATEGORY].length).toBeGreaterThan(0)
    })
  })
})
