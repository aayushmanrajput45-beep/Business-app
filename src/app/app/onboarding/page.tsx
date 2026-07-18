"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BUSINESS_CATEGORIES, MODULES } from "@/config"
import { Zap, ArrowRight, ArrowLeft, Check, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  { id: 1, title: "Business Name", description: "What's your business called?" },
  { id: 2, title: "Business Category", description: "What type of business do you run?" },
  { id: 3, title: "Modules", description: "Select the modules you need" },
  { id: 4, title: "All Set!", description: "Your workspace is ready" },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [businessName, setBusinessName] = useState("")
  const [category, setCategory] = useState("")
  const [selectedModules, setSelectedModules] = useState<string[]>([])

  const toggleModule = (id: string) => {
    setSelectedModules(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    )
  }

  const handleNext = () => {
    if (step < 4) setStep(step + 1)
    else router.push("/app/dashboard")
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-muted/50">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
            <Zap className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Set up your workspace</h1>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border-2",
                step > s.id ? "bg-primary border-primary text-primary-foreground" :
                step === s.id ? "border-primary text-primary" :
                "border-muted text-muted-foreground"
              )}>
                {step > s.id ? <Check className="w-4 h-4" /> : s.id}
              </div>
              {i < steps.length - 1 && (
                <div className={cn("w-12 h-0.5", step > s.id ? "bg-primary" : "bg-muted")} />
              )}
            </div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{steps[step - 1].title}</CardTitle>
            <CardDescription>{steps[step - 1].description}</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Step 1: Business Name */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business Name *</Label>
                  <Input
                    id="businessName"
                    placeholder="e.g., Sharma Electricals"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  You can change this later in settings.
                </p>
              </div>
            )}

            {/* Step 2: Category */}
            {step === 2 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {BUSINESS_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={cn(
                      "p-4 rounded-lg border text-left transition-all",
                      category === cat.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "hover:bg-muted"
                    )}
                  >
                    <p className="font-medium text-sm">{cat.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{cat.description}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Step 3: Modules */}
            {step === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Select the modules you want to use. You can enable more later.</p>
                <div className="grid grid-cols-2 gap-3">
                  {MODULES.map((mod) => (
                    <button
                      key={mod.id}
                      onClick={() => toggleModule(mod.id)}
                      className={cn(
                        "p-3 rounded-lg border text-left transition-all flex items-center gap-3",
                        selectedModules.includes(mod.id) ? "border-primary bg-primary/5" : "hover:bg-muted"
                      )}
                    >
                      <div className={cn(
                        "w-5 h-5 rounded flex items-center justify-center border",
                        selectedModules.includes(mod.id) ? "bg-primary border-primary" : "border-muted"
                      )}>
                        {selectedModules.includes(mod.id) && <Check className="w-3 h-3 text-primary-foreground" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{mod.label}</p>
                        <p className="text-xs text-muted-foreground">{mod.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Done */}
            {step === 4 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">You&apos;re all set!</h3>
                <p className="text-muted-foreground mb-4">
                  Your workspace &ldquo;{businessName || "My Business"}&rdquo; is ready.
                </p>
                <p className="text-sm text-muted-foreground">
                  Category: <strong>{BUSINESS_CATEGORIES.find(c => c.id === category)?.label || "General"}</strong>
                </p>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              {step > 1 ? (
                <Button variant="outline" onClick={handleBack}>
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
              ) : (
                <div />
              )}
              <Button onClick={handleNext} disabled={
                (step === 1 && !businessName) ||
                (step === 2 && !category)
              }>
                {step === 4 ? "Go to Dashboard" : "Continue"} {step !== 4 && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
