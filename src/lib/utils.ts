import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(
  amount: number,
  currency: string = "INR"
): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(date: string | Date, locale: string = "en-IN"): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date))
}

export function formatDateTime(date: string | Date, locale: string = "en-IN"): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date))
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + "..."
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function generateId(prefix: string = ""): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = ""
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return prefix ? `${prefix}-${result}` : result
}

export function calculateTax(
  amount: number,
  rate: number,
  type: "inclusive" | "exclusive" = "exclusive"
): { base: number; tax: number; total: number } {
  if (type === "inclusive") {
    const base = amount / (1 + rate / 100)
    const tax = amount - base
    return { base, tax, total: amount }
  }
  const tax = (amount * rate) / 100
  return { base: amount, tax, total: amount + tax }
}

export function calculateGST(
  amount: number,
  rate: number,
  isInterState: boolean
): { cgst: number; sgst: number; igst: number; total: number } {
  if (isInterState) {
    const igst = (amount * rate) / 100
    return { cgst: 0, sgst: 0, igst, total: amount + igst }
  }
  const halfRate = rate / 2
  const cgst = (amount * halfRate) / 100
  const sgst = (amount * halfRate) / 100
  return { cgst, sgst, igst: 0, total: amount + cgst + sgst }
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}
