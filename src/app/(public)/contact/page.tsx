"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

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
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground">We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardContent className="p-6">
                {sent ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">✓</div>
                    <h3 className="font-semibold mb-2">Message Sent!</h3>
                    <p className="text-sm text-muted-foreground">We&apos;ll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Name *</Label><Input required /></div>
                      <div className="space-y-2"><Label>Email *</Label><Input type="email" required /></div>
                    </div>
                    <div className="space-y-2"><Label>Subject</Label><Input placeholder="How can we help?" /></div>
                    <div className="space-y-2"><Label>Message *</Label><Textarea rows={5} required placeholder="Tell us about your needs..." /></div>
                    <Button type="submit">Send Message</Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <Mail className="w-5 h-5 text-primary mb-2" />
                <p className="font-medium text-sm">Email</p>
                <p className="text-sm text-muted-foreground">hello@businessos.app</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <Phone className="w-5 h-5 text-primary mb-2" />
                <p className="font-medium text-sm">Phone</p>
                <p className="text-sm text-muted-foreground">+91 98765 43210</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <MapPin className="w-5 h-5 text-primary mb-2" />
                <p className="font-medium text-sm">Office</p>
                <p className="text-sm text-muted-foreground">Pune, Maharashtra, India</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
