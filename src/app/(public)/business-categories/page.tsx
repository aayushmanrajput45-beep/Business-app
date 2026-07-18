import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BUSINESS_CATEGORIES } from "@/config"
import {
  Wrench, Briefcase, ShoppingBag, HardHat, GraduationCap, Factory,
  Sparkles, UtensilsCrossed, Building2, Settings, Camera, MoreHorizontal,
} from "lucide-react"
import { ArrowRight } from "lucide-react"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench, Briefcase, ShoppingBag, HardHat, GraduationCap, Factory,
  Sparkles, UtensilsCrossed, Building2, Settings, Camera, MoreHorizontal,
}

export default function BusinessCategoriesPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">Business OS</Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</Link>
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">Sign In</Link>
          </nav>
          <Button size="sm" asChild><Link href="/register">Start Free</Link></Button>
        </div>
      </header>

      <main className="container py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Business Categories</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Business OS adapts to your industry with personalized pipeline stages, labels, templates, and terminology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {BUSINESS_CATEGORIES.map((cat) => {
            const Icon = iconMap[cat.icon] || MoreHorizontal
            return (
              <Card key={cat.id} className="card-interactive">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{cat.label}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{cat.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {cat.pipelineStages.slice(0, 4).map((stage) => (
                      <span key={stage} className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        {stage}
                      </span>
                    ))}
                    {cat.pipelineStages.length > 4 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        +{cat.pipelineStages.length - 4} more
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold mb-4">Don&apos;t see your business type?</h2>
          <p className="text-muted-foreground mb-6">Select &ldquo;Other&rdquo; during signup and customize everything to your needs.</p>
          <Button size="lg" asChild>
            <Link href="/register">Get Started <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </main>
    </div>
  )
}
