import { type BusinessCategory } from "@/types"

export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Business OS"
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true"
export const MAX_FILE_SIZE_MB = parseInt(process.env.MAX_FILE_SIZE_MB || "10")

export const BUSINESS_CATEGORIES: {
  id: BusinessCategory
  label: string
  description: string
  icon: string
  accent: string
  pipelineStages: string[]
  suggestedModules: string[]
  sampleData: Record<string, unknown>
}[] = [
  {
    id: "service",
    label: "Service Business",
    description: "Plumbing, electrical, cleaning, IT services, and more",
    icon: "Wrench",
    accent: "#2563eb",
    pipelineStages: ["New Inquiry", "Site Visit", "Estimate Sent", "Negotiation", "Won", "Lost"],
    suggestedModules: ["leads", "customers", "quotations", "invoices", "tasks", "payments"],
    sampleData: {},
  },
  {
    id: "agency",
    label: "Agency or Consultancy",
    description: "Marketing, design, consulting, legal, financial advisory",
    icon: "Briefcase",
    accent: "#7c3aed",
    pipelineStages: ["Lead", "Discovery Call", "Proposal", "Negotiation", "Closed Won", "Closed Lost"],
    suggestedModules: ["leads", "customers", "quotations", "invoices", "projects", "tasks"],
    sampleData: {},
  },
  {
    id: "retail",
    label: "Retail or Trading",
    description: "Wholesale, retail shop, e-commerce, distribution",
    icon: "ShoppingBag",
    accent: "#059669",
    pipelineStages: ["New", "Contacted", "Quoted", "Order Placed", "Delivered", "Lost"],
    suggestedModules: ["products", "customers", "quotations", "invoices", "payments", "expenses"],
    sampleData: {},
  },
  {
    id: "construction",
    label: "Construction or Project Business",
    description: "Building, renovation, infrastructure, contracting",
    icon: "HardHat",
    accent: "#d97706",
    pipelineStages: ["Enquiry", "Site Assessment", "Estimate", "Contract", "In Progress", "Completed", "Lost"],
    suggestedModules: ["leads", "customers", "quotations", "invoices", "projects", "expenses", "vendors"],
    sampleData: {},
  },
  {
    id: "education",
    label: "Education or Coaching",
    description: "Tuition, training institute, online courses, skill development",
    icon: "GraduationCap",
    accent: "#0891b2",
    pipelineStages: ["Enquiry", "Counselling", "Demo Class", "Enrolled", "Completed", "Dropped"],
    suggestedModules: ["leads", "customers", "invoices", "tasks", "calendar", "payments"],
    sampleData: {},
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    description: "Factory, production, assembly, packaging",
    icon: "Factory",
    accent: "#6366f1",
    pipelineStages: ["Enquiry", "Quotation", "Order Confirmed", "Production", "Dispatched", "Delivered", "Lost"],
    suggestedModules: ["products", "customers", "quotations", "invoices", "projects", "vendors", "expenses"],
    sampleData: {},
  },
  {
    id: "salon",
    label: "Salon and Beauty",
    description: "Hair salon, spa, beauty parlour, wellness center",
    icon: "Sparkles",
    accent: "#ec4899",
    pipelineStages: ["Walk-in", "Booked", "In Service", "Completed", "No Show"],
    suggestedModules: ["customers", "calendar", "appointments", "payments", "products"],
    sampleData: {},
  },
  {
    id: "restaurant",
    label: "Restaurant and Food Business",
    description: "Restaurant, cafe, cloud kitchen, catering, food truck",
    icon: "UtensilsCrossed",
    accent: "#ea580c",
    pipelineStages: ["New Order", "Preparing", "Ready", "Delivered", "Completed"],
    suggestedModules: ["products", "customers", "invoices", "expenses", "vendors", "payments"],
    sampleData: {},
  },
  {
    id: "real_estate",
    label: "Real Estate",
    description: "Property dealer, developer, rental management, brokerage",
    icon: "Building2",
    accent: "#0d9488",
    pipelineStages: ["New Lead", "Site Visit Scheduled", "Negotiation", "Token Received", "Deal Closed", "Lost"],
    suggestedModules: ["leads", "customers", "projects", "files", "payments", "invoices"],
    sampleData: {},
  },
  {
    id: "repair",
    label: "Repair and Maintenance",
    description: "Electronics repair, vehicle service, appliance repair, AMC",
    icon: "Settings",
    accent: "#64748b",
    pipelineStages: ["Received", "Diagnosis", "Estimate Sent", "Approved", "In Repair", "Ready for Pickup", "Delivered"],
    suggestedModules: ["leads", "customers", "quotations", "invoices", "tasks", "payments"],
    sampleData: {},
  },
  {
    id: "photography",
    label: "Photography and Events",
    description: "Photography studio, event management, videography",
    icon: "Camera",
    accent: "#a855f7",
    pipelineStages: ["Enquiry", "Meeting", "Booking Confirmed", "Event Day", "Editing", "Delivered", "Lost"],
    suggestedModules: ["leads", "customers", "quotations", "invoices", "calendar", "projects", "tasks"],
    sampleData: {},
  },
  {
    id: "other",
    label: "Other",
    description: "Any other type of business",
    icon: "MoreHorizontal",
    accent: "#6b7280",
    pipelineStages: ["New", "In Progress", "Completed", "Lost"],
    suggestedModules: ["leads", "customers", "quotations", "invoices", "tasks"],
    sampleData: {},
  },
]

export const MODULES = [
  { id: "leads", label: "Leads", icon: "UserPlus", description: "Manage potential customers" },
  { id: "customers", label: "Customers", icon: "Users", description: "Manage your customer base" },
  { id: "products", label: "Products & Services", icon: "Package", description: "Manage your catalog" },
  { id: "quotations", label: "Quotations", icon: "FileText", description: "Create and send quotes" },
  { id: "invoices", label: "Invoices", icon: "Receipt", description: "Create and track invoices" },
  { id: "payments", label: "Payments", icon: "CreditCard", description: "Record and track payments" },
  { id: "expenses", label: "Expenses", icon: "TrendingDown", description: "Track business expenses" },
  { id: "vendors", label: "Vendors", icon: "Truck", description: "Manage your suppliers" },
  { id: "tasks", label: "Tasks", icon: "CheckSquare", description: "Track tasks and follow-ups" },
  { id: "projects", label: "Projects", icon: "FolderKanban", description: "Manage business projects" },
  { id: "calendar", label: "Calendar", icon: "Calendar", description: "Schedule appointments" },
  { id: "team", label: "Team", icon: "UserCog", description: "Manage team and roles" },
  { id: "reports", label: "Reports", icon: "BarChart3", description: "Business analytics" },
  { id: "files", label: "Files", icon: "FolderOpen", description: "Document management" },
]

export const USER_ROLES = [
  { id: "owner" as const, label: "Owner", description: "Full access to everything" },
  { id: "admin" as const, label: "Admin", description: "Manage settings, team, and data" },
  { id: "manager" as const, label: "Manager", description: "Manage team and operations" },
  { id: "sales" as const, label: "Sales", description: "Manage leads, customers, quotations" },
  { id: "accountant" as const, label: "Accountant", description: "Manage invoices, payments, expenses" },
  { id: "employee" as const, label: "Employee", description: "Basic access to assigned tasks" },
  { id: "viewer" as const, label: "Viewer", description: "Read-only access" },
]

export const PIPELINE_STAGES_BY_CATEGORY: Record<BusinessCategory, string[]> = {
  service: ["New Inquiry", "Site Visit", "Estimate Sent", "Negotiation", "Won", "Lost"],
  agency: ["Lead", "Discovery Call", "Proposal", "Negotiation", "Closed Won", "Closed Lost"],
  retail: ["New", "Contacted", "Quoted", "Order Placed", "Delivered", "Lost"],
  construction: ["Enquiry", "Site Assessment", "Estimate", "Contract", "In Progress", "Completed", "Lost"],
  education: ["Enquiry", "Counselling", "Demo Class", "Enrolled", "Completed", "Dropped"],
  manufacturing: ["Enquiry", "Quotation", "Order Confirmed", "Production", "Dispatched", "Delivered", "Lost"],
  salon: ["Walk-in", "Booked", "In Service", "Completed", "No Show"],
  restaurant: ["New Order", "Preparing", "Ready", "Delivered", "Completed"],
  real_estate: ["New Lead", "Site Visit Scheduled", "Negotiation", "Token Received", "Deal Closed", "Lost"],
  repair: ["Received", "Diagnosis", "Estimate Sent", "Approved", "In Repair", "Ready for Pickup", "Delivered"],
  photography: ["Enquiry", "Meeting", "Booking Confirmed", "Event Day", "Editing", "Delivered", "Lost"],
  other: ["New", "In Progress", "Completed", "Lost"],
}

export const DEFAULT_CURRENCY = "INR"
export const DEFAULT_TIMEZONE = "Asia/Kolkata"
export const DEFAULT_TAX_RATE = 18

export const PAYMENT_METHODS = [
  { id: "cash", label: "Cash" },
  { id: "bank_transfer", label: "Bank Transfer" },
  { id: "upi", label: "UPI" },
  { id: "card", label: "Card" },
  { id: "cheque", label: "Cheque" },
  { id: "other", label: "Other" },
]

export const TAX_RATES = [0, 5, 12, 18, 28]

export const FILE_TYPES = {
  images: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  documents: ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  spreadsheets: ["application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "text/csv"],
}

export const MAX_FILE_SIZE = MAX_FILE_SIZE_MB * 1024 * 1024
