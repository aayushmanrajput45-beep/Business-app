import type { Metadata, Viewport } from "next"
import "./globals.css"
import { APP_NAME, APP_URL } from "@/config"

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — Run Your Business Smarter`,
    template: `%s | ${APP_NAME}`,
  },
  description: "Professional business management platform for leads, customers, quotations, invoices, payments, projects, and more. Built for Indian businesses.",
  metadataBase: new URL(APP_URL),
  openGraph: {
    title: APP_NAME,
    description: "Professional business management platform for modern businesses",
    type: "website",
    siteName: APP_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: APP_NAME,
    description: "Professional business management platform for modern businesses",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1e" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}
