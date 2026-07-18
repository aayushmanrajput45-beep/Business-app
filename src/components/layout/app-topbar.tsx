"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Bell, Moon, Sun, LogOut, User, Settings, HelpCircle } from "lucide-react"
import { demoNotifications } from "@/lib/demo-data"
import { getInitials } from "@/lib/utils"

export function AppTopbar() {
  const [dark, setDark] = useState(false)
  const unreadCount = demoNotifications.filter(n => !n.is_read).length

  const toggleDark = () => {
    setDark(!dark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6">
      {/* Search */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search customers, leads, invoices..."
            className="pl-9 bg-muted/50 border-0"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <Button variant="ghost" size="icon" onClick={toggleDark} title="Toggle theme">
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>

        {/* Notifications */}
        <DropdownMenu
          trigger={
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>
          }
        >
          <DropdownMenuLabel>Notifications</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {demoNotifications.map((n) => (
            <DropdownMenuItem key={n.id} className="py-2">
              <div className="flex items-start gap-2">
                {!n.is_read && <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />}
                <div>
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-xs text-muted-foreground">{n.message}</p>
                </div>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenu>

        {/* Help */}
        <Button variant="ghost" size="icon" asChild>
          <Link href="/help">
            <HelpCircle className="w-4 h-4" />
          </Link>
        </Button>

        {/* User menu */}
        <DropdownMenu
          trigger={
            <Button variant="ghost" className="gap-2">
              <Avatar className="w-7 h-7">
                <AvatarFallback className="text-xs">SU</AvatarFallback>
              </Avatar>
              <span className="text-sm hidden sm:block">Demo User</span>
            </Button>
          }
        >
          <DropdownMenuLabel>
            <p className="font-medium">Demo User</p>
            <p className="text-xs text-muted-foreground">demo@businessos.app</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User className="w-4 h-4 mr-2" /> Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="w-4 h-4 mr-2" /> Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </DropdownMenuItem>
        </DropdownMenu>
      </div>
    </header>
  )
}
