"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard, Users, UserPlus, Package, FileText, Receipt, CreditCard,
  TrendingDown, Truck, CheckSquare, FolderKanban, Calendar, UserCog,
  BarChart3, FolderOpen, Settings, Zap, X, ChevronDown,
} from "lucide-react"

const navItems = [
  { title: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { title: "Leads", href: "/app/leads", icon: UserPlus, module: "leads" },
  { title: "Customers", href: "/app/customers", icon: Users, module: "customers" },
  { title: "Products & Services", href: "/app/products", icon: Package, module: "products" },
  { title: "Quotations", href: "/app/quotations", icon: FileText, module: "quotations" },
  { title: "Invoices", href: "/app/invoices", icon: Receipt, module: "invoices" },
  { title: "Payments", href: "/app/payments", icon: CreditCard, module: "payments" },
  { title: "Expenses", href: "/app/expenses", icon: TrendingDown, module: "expenses" },
  { title: "Vendors", href: "/app/vendors", icon: Truck, module: "vendors" },
  { title: "Tasks", href: "/app/tasks", icon: CheckSquare, module: "tasks" },
  { title: "Projects", href: "/app/projects", icon: FolderKanban, module: "projects" },
  { title: "Calendar", href: "/app/calendar", icon: Calendar, module: "calendar" },
  { title: "Team", href: "/app/team", icon: UserCog, module: "team" },
  { title: "Reports", href: "/app/reports", icon: BarChart3, module: "reports" },
  { title: "Files", href: "/app/files", icon: FolderOpen, module: "files" },
]

export function AppSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-4 left-4 z-50 p-3 rounded-full bg-primary text-primary-foreground shadow-lg"
      >
        <Zap className="w-5 h-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 flex flex-col border-r bg-card transition-all duration-200",
          collapsed ? "w-16" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b">
          {!collapsed && (
            <Link href="/app/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">Business OS</span>
            </Link>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center mx-auto">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
          )}
          <button
            onClick={() => { setCollapsed(!collapsed); setMobileOpen(false) }}
            className="p-1 rounded hover:bg-accent"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <ChevronDown className={cn("w-4 h-4 transition-transform", collapsed ? "rotate-[-90deg]" : "rotate-90")} />}
          </button>
        </div>

        {/* Business name */}
        {!collapsed && (
          <div className="px-4 py-3 border-b">
            <p className="text-xs text-muted-foreground">Workspace</p>
            <p className="font-medium text-sm truncate">Sharma Electricals</p>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent",
                      collapsed && "justify-center"
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span>{item.title}</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Settings */}
        <div className="p-2 border-t">
          <Link
            href="/app/settings"
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname?.startsWith("/app/settings")
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-accent",
              collapsed && "justify-center"
            )}
          >
            <Settings className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </Link>
        </div>
      </aside>
    </>
  )
}
