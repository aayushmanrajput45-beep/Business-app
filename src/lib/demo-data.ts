import type {
  Business, Customer, Lead, Product, Quotation, Invoice,
  Payment, Expense, Vendor, Task, Project, Notification,
  DashboardStats, BusinessCategory
} from "@/types"

// Demo business
export const demoBusiness: Business = {
  id: "demo-business-1",
  name: "Sharma Electricals & Services",
  category: "service" as BusinessCategory,
  logo_url: null,
  address: "42, MG Road",
  city: "Pune",
  state: "Maharashtra",
  pincode: "411001",
  country: "India",
  phone: "+91 98765 43210",
  email: "contact@sharmaelectricals.demo",
  website: "www.sharmaelectricals.demo",
  gstin: "27AABCS1234A1ZP",
  currency: "INR",
  timezone: "Asia/Kolkata",
  invoice_prefix: "INV",
  quotation_prefix: "QT",
  default_tax_rate: 18,
  tax_type: "exclusive",
  payment_terms: 30,
  default_notes: "Thank you for your business!",
  terms_conditions: "Payment due within 30 days of invoice date.",
  onboarding_completed: true,
  created_at: "2024-01-15T00:00:00Z",
  updated_at: "2024-06-01T00:00:00Z",
}

export const demoCustomers: Customer[] = [
  {
    id: "c1", business_id: "demo-business-1", name: "Rajesh Kumar",
    email: "rajesh@example.com", phone: "+91 98765 11111",
    company: "Kumar Enterprises", gstin: "27AABCK1234A1ZP",
    type: "business", address: "12, Industrial Area",
    city: "Pune", state: "Maharashtra", pincode: "411002",
    tags: ["vip", "regular"], notes: "Long-term customer since 2020",
    status: "active", created_at: "2024-01-20T00:00:00Z", updated_at: "2024-06-01T00:00:00Z",
  },
  {
    id: "c2", business_id: "demo-business-1", name: "Priya Sharma",
    email: "priya@example.com", phone: "+91 98765 22222",
    company: null, gstin: null, type: "individual",
    address: "45, Green Park", city: "Mumbai", state: "Maharashtra", pincode: "400001",
    tags: ["residential"], notes: "Home renovation project",
    status: "active", created_at: "2024-02-10T00:00:00Z", updated_at: "2024-05-15T00:00:00Z",
  },
  {
    id: "c3", business_id: "demo-business-1", name: "Amit Patel",
    email: "amit@patelcorp.com", phone: "+91 98765 33333",
    company: "Patel Corp", gstin: "27AAPCP5678A1ZQ",
    type: "business", address: "78, Business Park", city: "Pune", state: "Maharashtra", pincode: "411014",
    tags: ["corporate", "regular"], notes: "Annual maintenance contract",
    status: "active", created_at: "2024-03-05T00:00:00Z", updated_at: "2024-06-10T00:00:00Z",
  },
  {
    id: "c4", business_id: "demo-business-1", name: "Sneha Reddy",
    email: "sneha@example.com", phone: "+91 98765 44444",
    company: "Reddy Boutique", gstin: null,
    type: "business", address: "23, Fashion Street", city: "Pune", state: "Maharashtra", pincode: "411001",
    tags: ["new"], notes: "New shop electrical setup",
    status: "active", created_at: "2024-05-20T00:00:00Z", updated_at: "2024-05-20T00:00:00Z",
  },
  {
    id: "c5", business_id: "demo-business-1", name: "Vikram Singh",
    email: "vikram@example.com", phone: "+91 98765 55555",
    company: null, gstin: null, type: "individual",
    address: "56, Lake View", city: "Pune", state: "Maharashtra", pincode: "411015",
    tags: [], notes: "",
    status: "active", created_at: "2024-06-01T00:00:00Z", updated_at: "2024-06-01T00:00:00Z",
  },
]

export const demoLeads: Lead[] = [
  {
    id: "l1", business_id: "demo-business-1", name: "Anil Mehta",
    email: "anil@example.com", phone: "+91 98765 66666",
    company: "Mehta Builders", source: "referral", status: "qualified",
    priority: "high", estimated_value: 250000, assigned_to: null,
    next_follow_up: "2024-07-20", notes: "Large commercial project",
    lost_reason: null, tags: ["hot"], created_at: "2024-06-15T00:00:00Z", updated_at: "2024-07-01T00:00:00Z",
  },
  {
    id: "l2", business_id: "demo-business-1", name: "Deepa Nair",
    email: "deepa@example.com", phone: "+91 98765 77777",
    company: null, source: "website", status: "contacted",
    priority: "medium", estimated_value: 75000, assigned_to: null,
    next_follow_up: "2024-07-18", notes: "Home rewiring enquiry",
    lost_reason: null, tags: [], created_at: "2024-07-01T00:00:00Z", updated_at: "2024-07-10T00:00:00Z",
  },
  {
    id: "l3", business_id: "demo-business-1", name: "Rohit Verma",
    email: "rohit@example.com", phone: "+91 98765 88888",
    company: "Verma Industries", source: "cold_call", status: "new",
    priority: "low", estimated_value: 50000, assigned_to: null,
    next_follow_up: null, notes: "Factory maintenance enquiry",
    lost_reason: null, tags: [], created_at: "2024-07-10T00:00:00Z", updated_at: "2024-07-10T00:00:00Z",
  },
  {
    id: "l4", business_id: "demo-business-1", name: "Kavita Joshi",
    email: "kavita@example.com", phone: "+91 98765 99999",
    company: "Joshi Academy", source: "advertisement", status: "proposal",
    priority: "high", estimated_value: 180000, assigned_to: null,
    next_follow_up: "2024-07-16", notes: "Complete electrical setup for new academy",
    lost_reason: null, tags: ["hot"], created_at: "2024-06-20T00:00:00Z", updated_at: "2024-07-12T00:00:00Z",
  },
]

export const demoProducts: Product[] = [
  {
    id: "p1", business_id: "demo-business-1", name: "Electrical Wiring (per point)",
    description: "Complete wiring with concealed conduit", type: "service",
    sku: "SVC-WIRE-001", category: "Wiring", unit: "point",
    price: 850, discount: 0, tax_rate: 18, hsn_sac: "99852", is_active: true,
    created_at: "2024-01-15T00:00:00Z", updated_at: "2024-01-15T00:00:00Z",
  },
  {
    id: "p2", business_id: "demo-business-1", name: "MCB Panel Installation",
    description: "Installation of MCB distribution panel", type: "service",
    sku: "SVC-MCB-001", category: "Panel", unit: "piece",
    price: 4500, discount: 0, tax_rate: 18, hsn_sac: "99852", is_active: true,
    created_at: "2024-01-15T00:00:00Z", updated_at: "2024-01-15T00:00:00Z",
  },
  {
    id: "p3", business_id: "demo-business-1", name: "LED Panel Light (15W)",
    description: "Premium quality LED panel light with driver", type: "product",
    sku: "PRD-LED-015", category: "Lighting", unit: "piece",
    price: 650, discount: 50, tax_rate: 18, hsn_sac: "9405", is_active: true,
    created_at: "2024-02-01T00:00:00Z", updated_at: "2024-02-01T00:00:00Z",
  },
  {
    id: "p4", business_id: "demo-business-1", name: "Fan Installation",
    description: "Ceiling fan installation with wiring", type: "service",
    sku: "SVC-FAN-001", category: "Installation", unit: "piece",
    price: 500, discount: 0, tax_rate: 18, hsn_sac: "99852", is_active: true,
    created_at: "2024-02-15T00:00:00Z", updated_at: "2024-02-15T00:00:00Z",
  },
  {
    id: "p5", business_id: "demo-business-1", name: "Annual Maintenance Contract",
    description: "Complete electrical maintenance for 1 year", type: "service",
    sku: "SVC-AMC-001", category: "Maintenance", unit: "year",
    price: 25000, discount: 0, tax_rate: 18, hsn_sac: "99859", is_active: true,
    created_at: "2024-03-01T00:00:00Z", updated_at: "2024-03-01T00:00:00Z",
  },
]

export const demoInvoices: Invoice[] = [
  {
    id: "inv1", business_id: "demo-business-1", invoice_number: "INV-2024-001",
    customer_id: "c1", quotation_id: null, status: "paid",
    items: [], subtotal: 42500, discount: 0, tax_amount: 7650, total: 50150,
    paid_amount: 50150, due_date: "2024-04-15", payment_terms: 30,
    notes: "Thank you for your business!", terms: null,
    place_of_supply: "Maharashtra", is_inter_state: false,
    created_by: "demo-user", created_at: "2024-03-15T00:00:00Z", updated_at: "2024-04-10T00:00:00Z",
    customer: demoCustomers[0],
  },
  {
    id: "inv2", business_id: "demo-business-1", invoice_number: "INV-2024-002",
    customer_id: "c3", quotation_id: null, status: "sent",
    items: [], subtotal: 75000, discount: 5000, tax_amount: 12600, total: 82600,
    paid_amount: 0, due_date: "2024-07-25", payment_terms: 30,
    notes: "", terms: null, place_of_supply: "Maharashtra", is_inter_state: false,
    created_by: "demo-user", created_at: "2024-06-25T00:00:00Z", updated_at: "2024-06-25T00:00:00Z",
    customer: demoCustomers[2],
  },
  {
    id: "inv3", business_id: "demo-business-1", invoice_number: "INV-2024-003",
    customer_id: "c2", quotation_id: null, status: "overdue",
    items: [], subtotal: 18500, discount: 0, tax_amount: 3330, total: 21830,
    paid_amount: 0, due_date: "2024-06-30", payment_terms: 15,
    notes: "", terms: null, place_of_supply: "Maharashtra", is_inter_state: false,
    created_by: "demo-user", created_at: "2024-06-15T00:00:00Z", updated_at: "2024-06-15T00:00:00Z",
    customer: demoCustomers[1],
  },
]

export const demoPayments: Payment[] = [
  {
    id: "pay1", business_id: "demo-business-1", invoice_id: "inv1",
    amount: 50150, method: "bank_transfer", reference_number: "NEFT123456",
    payment_date: "2024-04-10", notes: "Full payment received",
    created_at: "2024-04-10T00:00:00Z",
  },
]

export const demoTasks: Task[] = [
  {
    id: "t1", business_id: "demo-business-1", title: "Follow up with Anil Mehta",
    description: "Discuss commercial project timeline", status: "todo",
    priority: "high", due_date: "2024-07-20", assigned_to: null,
    related_type: "lead", related_id: "l1", is_recurring: false,
    recurrence_pattern: null, created_by: "demo-user",
    created_at: "2024-07-10T00:00:00Z", updated_at: "2024-07-10T00:00:00Z",
  },
  {
    id: "t2", business_id: "demo-business-1", title: "Send quotation to Kavita Joshi",
    description: "Academy electrical setup estimate", status: "in_progress",
    priority: "high", due_date: "2024-07-16", assigned_to: null,
    related_type: "lead", related_id: "l4", is_recurring: false,
    recurrence_pattern: null, created_by: "demo-user",
    created_at: "2024-07-12T00:00:00Z", updated_at: "2024-07-14T00:00:00Z",
  },
  {
    id: "t3", business_id: "demo-business-1", title: "Schedule maintenance visit - Patel Corp",
    description: "Quarterly AMC maintenance", status: "todo",
    priority: "medium", due_date: "2024-07-22", assigned_to: null,
    related_type: "customer", related_id: "c3", is_recurring: true,
    recurrence_pattern: "quarterly", created_by: "demo-user",
    created_at: "2024-07-05T00:00:00Z", updated_at: "2024-07-05T00:00:00Z",
  },
]

export const demoExpenses: Expense[] = [
  {
    id: "e1", business_id: "demo-business-1", category: "Materials",
    amount: 15000, date: "2024-07-01", vendor: "Electro Suppliers",
    payment_method: "bank_transfer", receipt_url: null,
    notes: "Wiring materials for Kumar project",
    created_at: "2024-07-01T00:00:00Z", updated_at: "2024-07-01T00:00:00Z",
  },
  {
    id: "e2", business_id: "demo-business-1", category: "Tools",
    amount: 8500, date: "2024-07-05", vendor: "Tool Hub",
    payment_method: "upi", receipt_url: null,
    notes: "New drill machine and tools",
    created_at: "2024-07-05T00:00:00Z", updated_at: "2024-07-05T00:00:00Z",
  },
  {
    id: "e3", business_id: "demo-business-1", category: "Transport",
    amount: 3200, date: "2024-07-08", vendor: null,
    payment_method: "cash", receipt_url: null,
    notes: "Site visit travel expenses",
    created_at: "2024-07-08T00:00:00Z", updated_at: "2024-07-08T00:00:00Z",
  },
]

export const demoNotifications: Notification[] = [
  {
    id: "n1", business_id: "demo-business-1", user_id: "demo-user",
    type: "follow_up_due", title: "Follow-up Due",
    message: "Follow up with Anil Mehta about commercial project",
    is_read: false, related_type: "lead", related_id: "l1",
    created_at: "2024-07-18T09:00:00Z",
  },
  {
    id: "n2", business_id: "demo-business-1", user_id: "demo-user",
    type: "invoice_overdue", title: "Invoice Overdue",
    message: "Invoice INV-2024-003 from Priya Sharma is overdue",
    is_read: false, related_type: "invoice", related_id: "inv3",
    created_at: "2024-07-01T09:00:00Z",
  },
  {
    id: "n3", business_id: "demo-business-1", user_id: "demo-user",
    type: "payment_received", title: "Payment Received",
    message: "Payment of ₹50,150 received from Kumar Enterprises",
    is_read: true, related_type: "payment", related_id: "pay1",
    created_at: "2024-04-10T14:00:00Z",
  },
]

export const demoDashboardStats: DashboardStats = {
  totalRevenue: 132750,
  pendingPayments: 104430,
  newLeads: 4,
  conversionRate: 68,
  pendingQuotations: 3,
  followUpsToday: 2,
  tasksDueToday: 3,
  monthlyExpenses: 26700,
}

export const demoRevenueData = [
  { month: "Jan", revenue: 45000, expenses: 22000 },
  { month: "Feb", revenue: 52000, expenses: 18000 },
  { month: "Mar", revenue: 78000, expenses: 35000 },
  { month: "Apr", revenue: 65000, expenses: 28000 },
  { month: "May", revenue: 89000, expenses: 32000 },
  { month: "Jun", revenue: 132750, expenses: 42000 },
  { month: "Jul", revenue: 45000, expenses: 26700 },
]

export const demoLeadPipelineData = [
  { stage: "New", count: 1, value: 50000 },
  { stage: "Contacted", count: 1, value: 75000 },
  { stage: "Qualified", count: 1, value: 250000 },
  { stage: "Proposal", count: 1, value: 180000 },
]
