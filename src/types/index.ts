// ============================================================
// Business OS - Core Type Definitions
// ============================================================

// Business Categories
export type BusinessCategory =
  | "service"
  | "agency"
  | "retail"
  | "construction"
  | "education"
  | "manufacturing"
  | "salon"
  | "restaurant"
  | "real_estate"
  | "repair"
  | "photography"
  | "other"

// User Roles
export type UserRole =
  | "owner"
  | "admin"
  | "manager"
  | "sales"
  | "accountant"
  | "employee"
  | "viewer"

// Lead Status
export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost"

// Lead Priority
export type LeadPriority = "low" | "medium" | "high" | "urgent"

// Lead Source
export type LeadSource =
  | "website"
  | "referral"
  | "social_media"
  | "cold_call"
  | "walk_in"
  | "advertisement"
  | "email"
  | "other"

// Quotation/Invoice Status
export type DocumentStatus =
  | "draft"
  | "sent"
  | "viewed"
  | "accepted"
  | "rejected"
  | "expired"
  | "converted"

export type InvoiceStatus =
  | "draft"
  | "sent"
  | "paid"
  | "partial"
  | "overdue"
  | "cancelled"

export type PaymentMethod =
  | "cash"
  | "bank_transfer"
  | "upi"
  | "card"
  | "cheque"
  | "other"

// Task Status & Priority
export type TaskStatus = "todo" | "in_progress" | "review" | "done" | "cancelled"
export type TaskPriority = "low" | "medium" | "high" | "urgent"

// Project Status
export type ProjectStatus = "planning" | "active" | "on_hold" | "completed" | "cancelled"

// Customer Type
export type CustomerType = "individual" | "business" | "government"

// Core Interfaces
export interface Profile {
  id: string
  email: string
  full_name: string
  avatar_url: string | null
  phone: string | null
  created_at: string
  updated_at: string
}

export interface Business {
  id: string
  name: string
  category: BusinessCategory
  logo_url: string | null
  address: string | null
  city: string | null
  state: string | null
  pincode: string | null
  country: string
  phone: string | null
  email: string | null
  website: string | null
  gstin: string | null
  currency: string
  timezone: string
  invoice_prefix: string
  quotation_prefix: string
  default_tax_rate: number
  tax_type: "inclusive" | "exclusive"
  payment_terms: number
  default_notes: string | null
  terms_conditions: string | null
  onboarding_completed: boolean
  created_at: string
  updated_at: string
}

export interface BusinessMember {
  id: string
  business_id: string
  profile_id: string
  role: UserRole
  status: "active" | "invited" | "inactive"
  invited_at: string | null
  joined_at: string | null
  profile?: Profile
}

export interface Customer {
  id: string
  business_id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  gstin: string | null
  type: CustomerType
  address: string | null
  city: string | null
  state: string | null
  pincode: string | null
  tags: string[]
  notes: string | null
  status: "active" | "archived"
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  business_id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  source: LeadSource
  status: LeadStatus
  priority: LeadPriority
  estimated_value: number | null
  assigned_to: string | null
  next_follow_up: string | null
  notes: string | null
  lost_reason: string | null
  tags: string[]
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  business_id: string
  name: string
  description: string | null
  type: "product" | "service"
  sku: string | null
  category: string | null
  unit: string | null
  price: number
  discount: number
  tax_rate: number
  hsn_sac: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Quotation {
  id: string
  business_id: string
  quotation_number: string
  customer_id: string
  status: DocumentStatus
  items: QuotationItem[]
  subtotal: number
  discount: number
  tax_amount: number
  total: number
  notes: string | null
  terms: string | null
  valid_until: string | null
  created_by: string
  created_at: string
  updated_at: string
  customer?: Customer
}

export interface QuotationItem {
  id: string
  quotation_id: string
  product_id: string | null
  description: string
  quantity: number
  unit_price: number
  discount: number
  tax_rate: number
  tax_amount: number
  amount: number
}

export interface Invoice {
  id: string
  business_id: string
  invoice_number: string
  customer_id: string
  quotation_id: string | null
  status: InvoiceStatus
  items: InvoiceItem[]
  subtotal: number
  discount: number
  tax_amount: number
  total: number
  paid_amount: number
  due_date: string | null
  payment_terms: number
  notes: string | null
  terms: string | null
  place_of_supply: string | null
  is_inter_state: boolean
  created_by: string
  created_at: string
  updated_at: string
  customer?: Customer
}

export interface InvoiceItem {
  id: string
  invoice_id: string
  product_id: string | null
  description: string
  quantity: number
  unit_price: number
  discount: number
  tax_rate: number
  tax_amount: number
  amount: number
}

export interface Payment {
  id: string
  business_id: string
  invoice_id: string | null
  amount: number
  method: PaymentMethod
  reference_number: string | null
  payment_date: string
  notes: string | null
  created_at: string
}

export interface Expense {
  id: string
  business_id: string
  category: string
  amount: number
  date: string
  vendor: string | null
  payment_method: PaymentMethod
  receipt_url: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Vendor {
  id: string
  business_id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  gstin: string | null
  address: string | null
  notes: string | null
  status: "active" | "archived"
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  business_id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  due_date: string | null
  assigned_to: string | null
  related_type: string | null
  related_id: string | null
  is_recurring: boolean
  recurrence_pattern: string | null
  created_by: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  business_id: string
  name: string
  description: string | null
  customer_id: string | null
  status: ProjectStatus
  start_date: string | null
  end_date: string | null
  budget: number | null
  progress: number
  created_by: string
  created_at: string
  updated_at: string
}

export interface ProjectMilestone {
  id: string
  project_id: string
  title: string
  description: string | null
  due_date: string | null
  status: "pending" | "in_progress" | "completed"
  created_at: string
}

export interface Appointment {
  id: string
  business_id: string
  title: string
  description: string | null
  start_time: string
  end_time: string
  customer_id: string | null
  assigned_to: string | null
  status: "scheduled" | "confirmed" | "completed" | "cancelled"
  created_at: string
}

export interface FileAttachment {
  id: string
  business_id: string
  file_name: string
  file_type: string
  file_size: number
  storage_path: string
  related_type: string | null
  related_id: string | null
  uploaded_by: string
  created_at: string
}

export interface Notification {
  id: string
  business_id: string
  user_id: string
  type: string
  title: string
  message: string
  is_read: boolean
  related_type: string | null
  related_id: string | null
  created_at: string
}

export interface ActivityLog {
  id: string
  business_id: string
  user_id: string
  action: string
  entity_type: string
  entity_id: string
  details: Record<string, unknown> | null
  created_at: string
  user?: Profile
}

export interface BusinessSettings {
  id: string
  business_id: string
  enabled_modules: string[]
  pipeline_stages: Record<string, string[]>
  default_templates: Record<string, string>
  notification_preferences: Record<string, boolean>
  updated_at: string
}

// Navigation Types
export interface NavItem {
  title: string
  href: string
  icon: string
  badge?: number
  children?: NavItem[]
  module?: string
}

// Dashboard Types
export interface DashboardStats {
  totalRevenue: number
  pendingPayments: number
  newLeads: number
  conversionRate: number
  pendingQuotations: number
  followUpsToday: number
  tasksDueToday: number
  monthlyExpenses: number
}

export interface ChartData {
  label: string
  value: number
}

// Filter Types
export interface PaginationParams {
  page: number
  limit: number
  sort?: string
  order?: "asc" | "desc"
}

export interface FilterParams extends PaginationParams {
  search?: string
  status?: string
  dateFrom?: string
  dateTo?: string
  [key: string]: string | number | undefined
}
