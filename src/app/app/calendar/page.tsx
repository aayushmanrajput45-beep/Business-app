"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar as CalIcon, Plus } from "lucide-react"

// Simple calendar view
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

interface CalendarEvent {
  id: string
  title: string
  date: string
  time: string
  type: "task" | "follow-up" | "meeting" | "appointment"
  customer?: string
}

const demoEvents: CalendarEvent[] = [
  { id: "ev1", title: "Follow up with Anil Mehta", date: "2024-07-20", time: "10:00", type: "follow-up", customer: "Anil Mehta" },
  { id: "ev2", title: "Send quotation to Kavita", date: "2024-07-18", time: "14:00", type: "task" },
  { id: "ev3", title: "Site visit - Kumar residence", date: "2024-07-22", time: "09:00", type: "appointment", customer: "Rajesh Kumar" },
  { id: "ev4", title: "AMC maintenance - Patel Corp", date: "2024-07-22", time: "11:00", type: "appointment", customer: "Patel Corp" },
  { id: "ev5", title: "Payment due - Priya Sharma", date: "2024-07-25", time: "", type: "follow-up" },
]

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

export default function CalendarPage() {
  const [currentDate] = useState(new Date(2024, 6, 1)) // July 2024
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const calendarDays = []
  for (let i = 0; i < firstDay; i++) calendarDays.push(null)
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i)

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return demoEvents.filter(e => e.date === dateStr)
  }

  const typeColors: Record<string, string> = {
    task: "bg-blue-100 text-blue-700 border-blue-200",
    "follow-up": "bg-orange-100 text-orange-700 border-orange-200",
    meeting: "bg-purple-100 text-purple-700 border-purple-200",
    appointment: "bg-green-100 text-green-700 border-green-200",
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Calendar</h1>
          <p className="text-muted-foreground">View and manage your schedule.</p>
        </div>
        <Button><Plus className="w-4 h-4 mr-2" /> New Event</Button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(typeColors).map(([type, color]) => (
          <div key={type} className="flex items-center gap-1.5">
            <span className={`w-3 h-3 rounded ${color.split(" ")[0]}`} />
            <span className="text-xs capitalize text-muted-foreground">{type}</span>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{months[month]} {year}</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-px">
            {days.map(day => (
              <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-px">
            {calendarDays.map((day, i) => {
              const events = day ? getEventsForDay(day) : []
              return (
                <div
                  key={i}
                  className={`min-h-24 p-1 border rounded ${!day ? "bg-transparent border-transparent" : "hover:bg-muted/50"}`}
                >
                  {day && (
                    <>
                      <span className="text-xs font-medium text-muted-foreground">{day}</span>
                      <div className="space-y-0.5 mt-1">
                        {events.slice(0, 2).map(event => (
                          <div
                            key={event.id}
                            className={`text-[10px] px-1 py-0.5 rounded border truncate ${typeColors[event.type]}`}
                            title={event.title}
                          >
                            {event.time && <span className="font-medium">{event.time} </span>}
                            {event.title}
                          </div>
                        ))}
                        {events.length > 2 && (
                          <span className="text-[10px] text-muted-foreground">+{events.length - 2} more</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {demoEvents.sort((a, b) => a.date.localeCompare(b.date)).map(event => (
              <div key={event.id} className="flex items-center gap-3 p-3 rounded-lg border">
                <div className={`w-2 h-8 rounded ${typeColors[event.type].split(" ")[0]}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{event.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {event.date} {event.time && `• ${event.time}`}
                    {event.customer && ` • ${event.customer}`}
                  </p>
                </div>
                <Badge variant="secondary" className="text-[10px] capitalize">{event.type}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
