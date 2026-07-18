import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight, BarChart3, Briefcase, Building2, Calendar, Camera, CheckCircle2, ChevronRight,
  Factory, FileText, GraduationCap, HardHat, MoreHorizontal, Package, Receipt, Settings,
  ShoppingBag, Sparkles, TrendingUp, Users, UtensilsCrossed, Wrench, Zap, Shield, Globe, Clock,
} from "lucide-react"

const categoryIcons: Record<string, React.ReactNode> = {
  service: <Wrench className="w-5 h-5" />,
  agency: <Briefcase className="w-5 h-5" />,
  retail: <ShoppingBag className="w-5 h-5" />,
  construction: <HardHat className="w-5 h-5" />,
  education: <GraduationCap className="w-5 h-5" />,
  manufacturing: <Factory className="w-5 h-5" />,
  salon: <Sparkles className="w-5 h-5" />,
  restaurant: <UtensilsCrossed className="w-5 h-5" />,
  real_estate: <Building2 className="w-5 h-5" />,
  repair: <Settings className="w-5 h-5" />,
  photography: <Camera className="w-5 h-5" />,
  other: <MoreHorizontal className="w-5 h-5" />,
}

const categories = [
  { id: "service", label: "Service Business", color: "bg-blue-50 text-blue-700 border-blue-100" },
  { id: "agency", label: "Agency / Consultancy", color: "bg-purple-50 text-purple-700 border-purple-100" },
  { id: "retail", label: "Retail / Trading", color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  { id: "construction", label: "Construction", color: "bg-amber-50 text-amber-700 border-amber-100" },
  { id: "education", label: "Education / Coaching", color: "bg-cyan-50 text-cyan-700 border-cyan-100" },
  { id: "manufacturing", label: "Manufacturing", color: "bg-indigo-50 text-indigo-700 border-indigo-100" },
  { id: "salon", label: "Salon & Beauty", color: "bg-pink-50 text-pink-700 border-pink-100" },
  { id: "restaurant", label: "Restaurant / Food", color: "bg-orange-50 text-orange-700 border-orange-100" },
  { id: "real_estate", label: "Real Estate", color: "bg-teal-50 text-teal-700 border-teal-100" },
  { id: "repair", label: "Repair & Maintenance", color: "bg-slate-50 text-slate-700 border-slate-100" },
  { id: "photography", label: "Photography & Events", color: "bg-violet-50 text-violet-700 border-violet-100" },
]

const features = [
  {
    icon: <Users className="w-5 h-5" />,
    title: "CRM & Lead Management",
    description: "Track leads from enquiry to conversion. Manage your customer pipeline with kanban boards and detailed activity timelines.",
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: "Quotations & Invoices",
    description: "Create professional quotations, convert them to invoices, and track payments. GST-ready with HSN/SAC support.",
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Reports & Analytics",
    description: "Real-time insights into revenue, expenses, conversions, and team performance. Export to CSV anytime.",
  },
  {
    icon: <Calendar className="w-5 h-5" />,
    title: "Tasks & Calendar",
    description: "Never miss a follow-up. Schedule tasks, set reminders, and manage your calendar all in one place.",
  },
  {
    icon: <Package className="w-5 h-5" />,
    title: "Products & Services",
    description: "Manage your complete catalog with pricing, tax rates, HSN/SAC codes, and inventory tracking.",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Team & Permissions",
    description: "Invite team members with role-based access. Control who sees what with granular permissions.",
  },
]

const workflow = [
  { step: "1", title: "Create Your Workspace", description: "Sign up, select your business category, and customize your workspace." },
  { step: "2", title: "Add Your Data", description: "Import customers, products, and services. Or start from scratch." },
  { step: "3", title: "Manage & Grow", description: "Track leads, create invoices, manage projects, and grow your business." },
]

const testimonials = [
  {
    quote: "This platform transformed how we manage our service business. Lead tracking and invoicing in one place is a game changer.",
    name: "Demo User",
    role: "Service Business Owner",
    note: "Demo testimonial",
  },
  {
    quote: "The quotation to invoice flow saves us hours every week. Our clients love the professional documents.",
    name: "Demo User",
    role: "Agency Director",
    note: "Demo testimonial",
  },
  {
    quote: "Finally a tool that understands Indian business needs — GST, HSN codes, payment tracking. Highly recommended.",
    name: "Demo User",
    role: "Retail Business Owner",
    note: "Demo testimonial",
  },
]

const faqs = [
  {
    q: "Is there a free plan?",
    a: "Yes! Start with our free plan that includes core features. Upgrade as your business grows.",
  },
  {
    q: "Can I use it for multiple business types?",
    a: "Absolutely. Business OS adapts to your business category with personalized labels, pipeline stages, and workflows.",
  },
  {
    q: "Is my data secure?",
    a: "We use enterprise-grade security with encrypted data, role-based access, and Row Level Security ensuring your business data stays private.",
  },
  {
    q: "Can I import existing data?",
    a: "Yes, import customers, products, and more via CSV. Our guided import makes it easy.",
  },
  {
    q: "Does it work on mobile?",
    a: "Business OS is fully responsive and works beautifully on desktop, tablet, and mobile devices.",
  },
]

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for getting started",
    features: ["Up to 50 customers", "Basic invoicing", "Lead management", "Task tracking", "Email support"],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Professional",
    price: "₹999",
    period: "/month",
    description: "For growing businesses",
    features: ["Unlimited customers", "Advanced reports", "Team collaboration", "Custom templates", "Priority support", "API access"],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations",
    features: ["Everything in Pro", "Multi-branch support", "Custom integrations", "Dedicated manager", "SLA guarantee", "On-premise option"],
    cta: "Contact Sales",
    highlight: false,
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">Business OS</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="/business-categories" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Categories</Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/demo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Demo</Link>
            <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
          </nav>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/register">Start Free <ArrowRight className="ml-1 w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="container py-20 md:py-32">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Built for Indian Businesses
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                Run Your Entire Business{" "}
                <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                  From One Place
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Manage leads, customers, quotations, invoices, payments, projects, and team — all in one professional platform designed for your business category.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/register">
                    Start Free <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/demo">
                    Explore Demo
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                No credit card required • Free plan available • Set up in 5 minutes
              </p>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 border-t" id="features">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Run Your Business</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From first lead to final payment, Business OS covers every aspect of your business operations.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="p-6 rounded-xl border bg-card hover:shadow-md transition-all duration-200">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Business Categories */}
        <section className="py-20 border-t bg-muted/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Every Business Type</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Select your category and get a workspace tailored to your industry with relevant pipeline stages, templates, and terminology.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <div key={cat.id} className={`p-4 rounded-xl border flex items-center gap-3 ${cat.color}`}>
                  {categoryIcons[cat.id]}
                  <span className="font-medium text-sm">{cat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 border-t">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Started in Minutes</h2>
              <p className="text-lg text-muted-foreground">Three simple steps to transform your business operations.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {workflow.map((step) => (
                <div key={step.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 border-t bg-muted/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Businesses Say</h2>
              <p className="text-sm text-muted-foreground italic">*Demo testimonials for illustration purposes</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {testimonials.map((t, i) => (
                <div key={i} className="p-6 rounded-xl border bg-card">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <CheckCircle2 key={j} className="w-4 h-4 text-green-500" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                    <p className="text-xs text-muted-foreground/60 italic mt-1">({t.note})</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-20 border-t">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
              <p className="text-lg text-muted-foreground">Start free, upgrade when you need more.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {pricingPlans.map((plan) => (
                <div
                  key={plan.name}
                  className={`p-8 rounded-xl border ${plan.highlight ? "border-primary shadow-lg ring-1 ring-primary" : "bg-card"}`}
                >
                  {plan.highlight && (
                    <div className="text-xs font-semibold text-primary mb-2">MOST POPULAR</div>
                  )}
                  <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={plan.highlight ? "default" : "outline"} asChild>
                    <Link href="/register">{plan.cta}</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 border-t bg-muted/30">
          <div className="container max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q} className="p-6 rounded-xl border bg-card">
                  <h3 className="font-semibold mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 border-t">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of businesses managing their operations with Business OS. Start your free account today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/register">
                  Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Talk to Sales</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-bold">Business OS</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional business management for modern businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link href="/features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link></li>
                <li><Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</Link></li>
                <li><Link href="/business-categories" className="text-sm text-muted-foreground hover:text-foreground">Categories</Link></li>
                <li><Link href="/demo" className="text-sm text-muted-foreground hover:text-foreground">Demo</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">About</Link></li>
                <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link></li>
                <li><Link href="/help" className="text-sm text-muted-foreground hover:text-foreground">Help Center</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2024 Business OS. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <Clock className="w-4 h-4 text-muted-foreground" />
              <Shield className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
