-- Business OS Database Schema
-- Multi-tenant SaaS with Row Level Security
-- Run this migration in your Supabase SQL editor

-- ============================================================
-- EXTENSIONS
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PROFILES (extends Supabase auth.users)
-- ============================================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BUSINESS CATEGORIES
-- ============================================================
CREATE TABLE public.business_categories (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  accent_color TEXT,
  pipeline_stages JSONB DEFAULT '[]',
  suggested_modules JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BUSINESSES
-- ============================================================
CREATE TABLE public.businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL REFERENCES public.business_categories(id),
  logo_url TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,
  country TEXT DEFAULT 'India',
  phone TEXT,
  email TEXT,
  website TEXT,
  gstin TEXT,
  currency TEXT DEFAULT 'INR',
  timezone TEXT DEFAULT 'Asia/Kolkata',
  invoice_prefix TEXT DEFAULT 'INV',
  quotation_prefix TEXT DEFAULT 'QT',
  default_tax_rate NUMERIC DEFAULT 18,
  tax_type TEXT DEFAULT 'exclusive' CHECK (tax_type IN ('inclusive', 'exclusive')),
  payment_terms INTEGER DEFAULT 30,
  default_notes TEXT,
  terms_conditions TEXT,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BUSINESS MEMBERS
-- ============================================================
CREATE TABLE public.business_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'employee' CHECK (role IN ('owner', 'admin', 'manager', 'sales', 'accountant', 'employee', 'viewer')),
  status TEXT DEFAULT 'invited' CHECK (status IN ('active', 'invited', 'inactive')),
  invited_at TIMESTAMPTZ,
  joined_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(business_id, profile_id)
);

-- ============================================================
-- CUSTOMERS
-- ============================================================
CREATE TABLE public.customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  gstin TEXT,
  type TEXT DEFAULT 'individual' CHECK (type IN ('individual', 'business', 'government')),
  address TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,
  tags TEXT[] DEFAULT '{}',
  notes TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- LEADS
-- ============================================================
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  source TEXT DEFAULT 'website',
  status TEXT DEFAULT 'new',
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  estimated_value NUMERIC,
  assigned_to UUID REFERENCES public.profiles(id),
  next_follow_up DATE,
  notes TEXT,
  lost_reason TEXT,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PRODUCTS & SERVICES
-- ============================================================
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL DEFAULT 'service' CHECK (type IN ('product', 'service')),
  sku TEXT,
  category TEXT,
  unit TEXT,
  price NUMERIC NOT NULL DEFAULT 0,
  discount NUMERIC DEFAULT 0,
  tax_rate NUMERIC DEFAULT 0,
  hsn_sac TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- QUOTATIONS
-- ============================================================
CREATE TABLE public.quotations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  quotation_number TEXT NOT NULL,
  customer_id UUID NOT NULL REFERENCES public.customers(id),
  status TEXT DEFAULT 'draft',
  subtotal NUMERIC DEFAULT 0,
  discount NUMERIC DEFAULT 0,
  tax_amount NUMERIC DEFAULT 0,
  total NUMERIC DEFAULT 0,
  notes TEXT,
  terms TEXT,
  valid_until DATE,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.quotation_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quotation_id UUID NOT NULL REFERENCES public.quotations(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id),
  description TEXT NOT NULL,
  quantity NUMERIC NOT NULL DEFAULT 1,
  unit_price NUMERIC NOT NULL DEFAULT 0,
  discount NUMERIC DEFAULT 0,
  tax_rate NUMERIC DEFAULT 0,
  tax_amount NUMERIC DEFAULT 0,
  amount NUMERIC DEFAULT 0
);

-- ============================================================
-- INVOICES
-- ============================================================
CREATE TABLE public.invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  invoice_number TEXT NOT NULL,
  customer_id UUID NOT NULL REFERENCES public.customers(id),
  quotation_id UUID REFERENCES public.quotations(id),
  status TEXT DEFAULT 'draft',
  subtotal NUMERIC DEFAULT 0,
  discount NUMERIC DEFAULT 0,
  tax_amount NUMERIC DEFAULT 0,
  total NUMERIC DEFAULT 0,
  paid_amount NUMERIC DEFAULT 0,
  due_date DATE,
  payment_terms INTEGER DEFAULT 30,
  notes TEXT,
  terms TEXT,
  place_of_supply TEXT,
  is_inter_state BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.invoice_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invoice_id UUID NOT NULL REFERENCES public.invoices(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id),
  description TEXT NOT NULL,
  quantity NUMERIC NOT NULL DEFAULT 1,
  unit_price NUMERIC NOT NULL DEFAULT 0,
  discount NUMERIC DEFAULT 0,
  tax_rate NUMERIC DEFAULT 0,
  tax_amount NUMERIC DEFAULT 0,
  amount NUMERIC DEFAULT 0
);

-- ============================================================
-- PAYMENTS
-- ============================================================
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  invoice_id UUID REFERENCES public.invoices(id),
  amount NUMERIC NOT NULL,
  method TEXT DEFAULT 'cash',
  reference_number TEXT,
  payment_date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- EXPENSES
-- ============================================================
CREATE TABLE public.expenses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  date DATE NOT NULL,
  vendor TEXT,
  payment_method TEXT DEFAULT 'cash',
  receipt_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- VENDORS
-- ============================================================
CREATE TABLE public.vendors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  gstin TEXT,
  address TEXT,
  notes TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- TASKS
-- ============================================================
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'todo',
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  due_date DATE,
  assigned_to UUID REFERENCES public.profiles(id),
  related_type TEXT,
  related_id UUID,
  is_recurring BOOLEAN DEFAULT FALSE,
  recurrence_pattern TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PROJECTS
-- ============================================================
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  customer_id UUID REFERENCES public.customers(id),
  status TEXT DEFAULT 'planning',
  start_date DATE,
  end_date DATE,
  budget NUMERIC,
  progress INTEGER DEFAULT 0,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.project_milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  due_date DATE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- APPOINTMENTS
-- ============================================================
CREATE TABLE public.appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  customer_id UUID REFERENCES public.customers(id),
  assigned_to UUID REFERENCES public.profiles(id),
  status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- FILES
-- ============================================================
CREATE TABLE public.files (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  storage_path TEXT NOT NULL,
  related_type TEXT,
  related_id UUID,
  uploaded_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  related_type TEXT,
  related_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ACTIVITY LOGS
-- ============================================================
CREATE TABLE public.activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- BUSINESS SETTINGS
-- ============================================================
CREATE TABLE public.business_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE UNIQUE,
  enabled_modules JSONB DEFAULT '[]',
  pipeline_stages JSONB DEFAULT '{}',
  default_templates JSONB DEFAULT '{}',
  notification_preferences JSONB DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SUBSCRIPTION PLANS
-- ============================================================
CREATE TABLE public.subscription_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  billing_cycle TEXT DEFAULT 'monthly',
  features JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES public.subscription_plans(id),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'past_due', 'trial')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_business_members_business ON public.business_members(business_id);
CREATE INDEX idx_business_members_profile ON public.business_members(profile_id);
CREATE INDEX idx_customers_business ON public.customers(business_id);
CREATE INDEX idx_leads_business ON public.leads(business_id);
CREATE INDEX idx_leads_status ON public.leads(status);
CREATE INDEX idx_products_business ON public.products(business_id);
CREATE INDEX idx_quotations_business ON public.quotations(business_id);
CREATE INDEX idx_quotations_customer ON public.quotations(customer_id);
CREATE INDEX idx_invoices_business ON public.invoices(business_id);
CREATE INDEX idx_invoices_customer ON public.invoices(customer_id);
CREATE INDEX idx_invoices_status ON public.invoices(status);
CREATE INDEX idx_payments_business ON public.payments(business_id);
CREATE INDEX idx_payments_invoice ON public.payments(invoice_id);
CREATE INDEX idx_expenses_business ON public.expenses(business_id);
CREATE INDEX idx_vendors_business ON public.vendors(business_id);
CREATE INDEX idx_tasks_business ON public.tasks(business_id);
CREATE INDEX idx_tasks_assigned ON public.tasks(assigned_to);
CREATE INDEX idx_projects_business ON public.projects(business_id);
CREATE INDEX idx_notifications_user ON public.notifications(user_id);
CREATE INDEX idx_notifications_read ON public.notifications(is_read);
CREATE INDEX idx_activity_logs_business ON public.activity_logs(business_id);
CREATE INDEX idx_files_business ON public.files(business_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- RLS POLICIES
-- ============================================================

-- Profiles: users can read/update their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Business Members: users can see their own memberships
CREATE POLICY "Users can view own memberships" ON public.business_members
  FOR SELECT USING (auth.uid() = profile_id);

-- Helper function to check if user is a member of a business
CREATE OR REPLACE FUNCTION public.is_business_member(biz_id UUID) RETURNS BOOLEAN
  LANGUAGE SQL STABLE
  AS $$ SELECT EXISTS(SELECT 1 FROM public.business_members WHERE business_id = biz_id AND profile_id = auth.uid() AND status = 'active') $$;

-- Helper function to check user's role in a business
CREATE OR REPLACE FUNCTION public.get_business_role(biz_id UUID) RETURNS TEXT
  LANGUAGE SQL STABLE
  AS $$ SELECT role FROM public.business_members WHERE business_id = biz_id AND profile_id = auth.uid() AND status = 'active' $$;

-- Businesses: members can access their businesses
CREATE POLICY "Members can view businesses" ON public.businesses
  FOR SELECT USING (public.is_business_member(id));
CREATE POLICY "Members can update businesses" ON public.businesses
  FOR UPDATE USING (public.is_business_member(id) AND public.get_business_role(id) IN ('owner', 'admin'));

-- Multi-tenant policies for all business-owned tables
-- Customers
CREATE POLICY "Members can view customers" ON public.customers
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can insert customers" ON public.customers
  FOR INSERT WITH CHECK (public.is_business_member(business_id));
CREATE POLICY "Members can update customers" ON public.customers
  FOR UPDATE USING (public.is_business_member(business_id));
CREATE POLICY "Members can delete customers" ON public.customers
  FOR DELETE USING (public.is_business_member(business_id) AND public.get_business_role(business_id) IN ('owner', 'admin', 'manager'));

-- Leads
CREATE POLICY "Members can view leads" ON public.leads
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can insert leads" ON public.leads
  FOR INSERT WITH CHECK (public.is_business_member(business_id));
CREATE POLICY "Members can update leads" ON public.leads
  FOR UPDATE USING (public.is_business_member(business_id));
CREATE POLICY "Members can delete leads" ON public.leads
  FOR DELETE USING (public.is_business_member(business_id));

-- Products
CREATE POLICY "Members can view products" ON public.products
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can insert products" ON public.products
  FOR INSERT WITH CHECK (public.is_business_member(business_id) AND public.get_business_role(business_id) IN ('owner', 'admin', 'manager'));
CREATE POLICY "Members can update products" ON public.products
  FOR UPDATE USING (public.is_business_member(business_id) AND public.get_business_role(business_id) IN ('owner', 'admin', 'manager'));

-- Quotations
CREATE POLICY "Members can view quotations" ON public.quotations
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can insert quotations" ON public.quotations
  FOR INSERT WITH CHECK (public.is_business_member(business_id));
CREATE POLICY "Members can update quotations" ON public.quotations
  FOR UPDATE USING (public.is_business_member(business_id));

-- Quotation Items
CREATE POLICY "Members can view quotation items" ON public.quotation_items
  FOR SELECT USING (EXISTS(SELECT 1 FROM public.quotations q WHERE q.id = quotation_id AND public.is_business_member(q.business_id)));
CREATE POLICY "Members can manage quotation items" ON public.quotation_items
  FOR ALL USING (EXISTS(SELECT 1 FROM public.quotations q WHERE q.id = quotation_id AND public.is_business_member(q.business_id)));

-- Invoices
CREATE POLICY "Members can view invoices" ON public.invoices
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can insert invoices" ON public.invoices
  FOR INSERT WITH CHECK (public.is_business_member(business_id));
CREATE POLICY "Members can update invoices" ON public.invoices
  FOR UPDATE USING (public.is_business_member(business_id));

-- Invoice Items
CREATE POLICY "Members can view invoice items" ON public.invoice_items
  FOR SELECT USING (EXISTS(SELECT 1 FROM public.invoices i WHERE i.id = invoice_id AND public.is_business_member(i.business_id)));
CREATE POLICY "Members can manage invoice items" ON public.invoice_items
  FOR ALL USING (EXISTS(SELECT 1 FROM public.invoices i WHERE i.id = invoice_id AND public.is_business_member(i.business_id)));

-- Payments
CREATE POLICY "Members can view payments" ON public.payments
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can insert payments" ON public.payments
  FOR INSERT WITH CHECK (public.is_business_member(business_id));

-- Expenses
CREATE POLICY "Members can view expenses" ON public.expenses
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can insert expenses" ON public.expenses
  FOR INSERT WITH CHECK (public.is_business_member(business_id));
CREATE POLICY "Members can update expenses" ON public.expenses
  FOR UPDATE USING (public.is_business_member(business_id));

-- Vendors
CREATE POLICY "Members can view vendors" ON public.vendors
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can manage vendors" ON public.vendors
  FOR ALL USING (public.is_business_member(business_id));

-- Tasks
CREATE POLICY "Members can view tasks" ON public.tasks
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can insert tasks" ON public.tasks
  FOR INSERT WITH CHECK (public.is_business_member(business_id));
CREATE POLICY "Members can update tasks" ON public.tasks
  FOR UPDATE USING (public.is_business_member(business_id));

-- Projects
CREATE POLICY "Members can view projects" ON public.projects
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can manage projects" ON public.projects
  FOR ALL USING (public.is_business_member(business_id));

-- Appointments
CREATE POLICY "Members can view appointments" ON public.appointments
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can manage appointments" ON public.appointments
  FOR ALL USING (public.is_business_member(business_id));

-- Files
CREATE POLICY "Members can view files" ON public.files
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Members can manage files" ON public.files
  FOR ALL USING (public.is_business_member(business_id));

-- Notifications
CREATE POLICY "Users can view own notifications" ON public.notifications
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON public.notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- Activity Logs
CREATE POLICY "Members can view activity logs" ON public.activity_logs
  FOR SELECT USING (public.is_business_member(business_id));

-- Business Settings
CREATE POLICY "Members can view settings" ON public.business_settings
  FOR SELECT USING (public.is_business_member(business_id));
CREATE POLICY "Admins can update settings" ON public.business_settings
  FOR UPDATE USING (public.is_business_member(business_id) AND public.get_business_role(business_id) IN ('owner', 'admin'));

-- Subscriptions
CREATE POLICY "Members can view subscriptions" ON public.subscriptions
  FOR SELECT USING (public.is_business_member(business_id));

-- ============================================================
-- SEED DATA: Business Categories
-- ============================================================
INSERT INTO public.business_categories (id, label, description, icon, accent_color, pipeline_stages, suggested_modules) VALUES
  ('service', 'Service Business', 'Plumbing, electrical, cleaning, IT services', 'Wrench', '#2563eb', '["New Inquiry","Site Visit","Estimate Sent","Negotiation","Won","Lost"]', '["leads","customers","quotations","invoices","tasks","payments"]'),
  ('agency', 'Agency or Consultancy', 'Marketing, design, consulting, legal', 'Briefcase', '#7c3aed', '["Lead","Discovery Call","Proposal","Negotiation","Closed Won","Closed Lost"]', '["leads","customers","quotations","invoices","projects","tasks"]'),
  ('retail', 'Retail or Trading', 'Wholesale, retail shop, distribution', 'ShoppingBag', '#059669', '["New","Contacted","Quoted","Order Placed","Delivered","Lost"]', '["products","customers","quotations","invoices","payments","expenses"]'),
  ('construction', 'Construction or Project Business', 'Building, renovation, contracting', 'HardHat', '#d97706', '["Enquiry","Site Assessment","Estimate","Contract","In Progress","Completed","Lost"]', '["leads","customers","quotations","invoices","projects","expenses","vendors"]'),
  ('education', 'Education or Coaching', 'Tuition, training, online courses', 'GraduationCap', '#0891b2', '["Enquiry","Counselling","Demo Class","Enrolled","Completed","Dropped"]', '["leads","customers","invoices","tasks","calendar","payments"]'),
  ('manufacturing', 'Manufacturing', 'Factory, production, assembly', 'Factory', '#6366f1', '["Enquiry","Quotation","Order Confirmed","Production","Dispatched","Delivered","Lost"]', '["products","customers","quotations","invoices","projects","vendors","expenses"]'),
  ('salon', 'Salon and Beauty', 'Hair salon, spa, beauty parlour', 'Sparkles', '#ec4899', '["Walk-in","Booked","In Service","Completed","No Show"]', '["customers","calendar","payments","products"]'),
  ('restaurant', 'Restaurant and Food Business', 'Restaurant, cafe, catering', 'UtensilsCrossed', '#ea580c', '["New Order","Preparing","Ready","Delivered","Completed"]', '["products","customers","invoices","expenses","vendors","payments"]'),
  ('real_estate', 'Real Estate', 'Property dealer, developer, brokerage', 'Building2', '#0d9488', '["New Lead","Site Visit","Negotiation","Token Received","Deal Closed","Lost"]', '["leads","customers","projects","files","payments","invoices"]'),
  ('repair', 'Repair and Maintenance', 'Electronics repair, vehicle service', 'Settings', '#64748b', '["Received","Diagnosis","Estimate Sent","Approved","In Repair","Ready","Delivered"]', '["leads","customers","quotations","invoices","tasks","payments"]'),
  ('photography', 'Photography and Events', 'Photography, event management', 'Camera', '#a855f7', '["Enquiry","Meeting","Booking Confirmed","Event Day","Editing","Delivered","Lost"]', '["leads","customers","quotations","invoices","calendar","projects","tasks"]'),
  ('other', 'Other', 'Any other type of business', 'MoreHorizontal', '#6b7280', '["New","In Progress","Completed","Lost"]', '["leads","customers","quotations","invoices","tasks"]');

-- ============================================================
-- SEED DATA: Subscription Plans
-- ============================================================
INSERT INTO public.subscription_plans (name, price, billing_cycle, features) VALUES
  ('Starter', 0, 'monthly', '{"customers": 50, "invoices_per_month": 100, "team_members": 1, "storage_gb": 1}'),
  ('Professional', 999, 'monthly', '{"customers": -1, "invoices_per_month": -1, "team_members": 10, "storage_gb": 5}'),
  ('Enterprise', 0, 'custom', '{"customers": -1, "invoices_per_month": -1, "team_members": -1, "storage_gb": -1}');
