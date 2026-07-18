import { describe, it, expect } from "vitest"
import { formatCurrency, formatDate, getInitials, truncate, slugify, calculateTax, calculateGST, generateId } from "@/lib/utils"

describe("formatCurrency", () => {
  it("formats INR correctly", () => {
    expect(formatCurrency(1000)).toBe("₹1,000.00")
    expect(formatCurrency(0)).toBe("₹0.00")
    expect(formatCurrency(123456.78)).toBe("₹1,23,456.78")
  })

  it("handles custom currency", () => {
    const result = formatCurrency(1000, "USD")
    expect(result).toContain("1,000")
  })
})

describe("formatDate", () => {
  it("formats date strings", () => {
    const result = formatDate("2024-06-15T00:00:00Z")
    expect(result).toContain("2024")
    expect(result).toContain("Jun")
    expect(result).toContain("15")
  })
})

describe("getInitials", () => {
  it("extracts initials from names", () => {
    expect(getInitials("John Doe")).toBe("JD")
    expect(getInitials("Alice")).toBe("A")
    expect(getInitials("Rajesh Kumar Singh")).toBe("RK")
  })
})

describe("truncate", () => {
  it("truncates long strings", () => {
    expect(truncate("Hello World", 5)).toBe("Hello...")
    expect(truncate("Short", 10)).toBe("Short")
  })
})

describe("slugify", () => {
  it("creates URL-safe slugs", () => {
    expect(slugify("Hello World")).toBe("hello-world")
    expect(slugify("My Business Name!")).toBe("my-business-name")
  })
})

describe("calculateTax", () => {
  it("calculates exclusive tax", () => {
    const result = calculateTax(1000, 18, "exclusive")
    expect(result.base).toBe(1000)
    expect(result.tax).toBe(180)
    expect(result.total).toBe(1180)
  })

  it("calculates inclusive tax", () => {
    const result = calculateTax(1180, 18, "inclusive")
    expect(result.base).toBeCloseTo(1000, 0)
    expect(result.tax).toBeCloseTo(180, 0)
    expect(result.total).toBe(1180)
  })
})

describe("calculateGST", () => {
  it("calculates intra-state GST (CGST + SGST)", () => {
    const result = calculateGST(1000, 18, false)
    expect(result.cgst).toBe(90)
    expect(result.sgst).toBe(90)
    expect(result.igst).toBe(0)
    expect(result.total).toBe(1180)
  })

  it("calculates inter-state GST (IGST)", () => {
    const result = calculateGST(1000, 18, true)
    expect(result.cgst).toBe(0)
    expect(result.sgst).toBe(0)
    expect(result.igst).toBe(180)
    expect(result.total).toBe(1180)
  })
})

describe("generateId", () => {
  it("generates unique IDs", () => {
    const id1 = generateId()
    const id2 = generateId()
    expect(id1).not.toBe(id2)
    expect(id1.length).toBe(6)
  })

  it("adds prefix when provided", () => {
    const id = generateId("INV")
    expect(id.startsWith("INV-")).toBe(true)
  })
})
