import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Book, MessageCircle, Video, Mail, Search } from "lucide-react"

const helpCategories = [
  { icon: Book, title: "Getting Started", description: "Learn the basics of setting up your workspace and navigating Business OS." },
  { icon: MessageCircle, title: "CRM & Leads", description: "Managing leads, customers, and your sales pipeline." },
  { icon: Video, title: "Invoicing", description: "Creating quotations, invoices, and recording payments." },
  { icon: Mail, title: "Team & Settings", description: "Managing team members, roles, and business settings." },
]

const faqs = [
  { q: "How do I create my first invoice?", a: "Go to Invoices → Create Invoice, select a customer, add items, and save. You can also convert a quotation to an invoice." },
  { q: "Can I import my existing customer data?", a: "Yes! Use CSV import from the Customers page. Download the template first for the correct format." },
  { q: "How do team permissions work?", a: "The business owner can invite team members and assign roles. Each role has specific access levels enforced server-side." },
  { q: "Is my data secure?", a: "We use enterprise-grade encryption, Row Level Security, and server-side authorization to ensure your data is always protected." },
  { q: "Can I customize invoice templates?", a: "Yes, you can customize quotation and invoice templates from Settings → Templates." },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">Business OS</Link>
          <Button size="sm" asChild><Link href="/register">Start Free</Link></Button>
        </div>
      </header>

      <main className="container py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Help Center</h1>
          <p className="text-lg text-muted-foreground">Find answers, guides, and support resources.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {helpCategories.map((cat) => {
            const Icon = cat.icon
            return (
              <Card key={cat.title} className="card-interactive">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{cat.title}</h3>
                    <p className="text-sm text-muted-foreground">{cat.description}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <Card key={faq.q}>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Still need help?</p>
          <Button asChild><Link href="/contact">Contact Support</Link></Button>
        </div>
      </main>
    </div>
  )
}
