"use client"

import { useState } from "react"
import type { Event } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, CalendarIcon } from "lucide-react"
import { EventModal } from "./event-modal"
import { getStatusColor } from "@/lib/utils/event-utils"
import { cn } from "@/lib/utils"

interface WeeklyCalendarProps {
  events: Event[]
}

export function WeeklyCalendar({ events }: WeeklyCalendarProps) {
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)

  // Função para obter o início da semana (domingo)
  const getWeekStart = (date: Date) => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day
    return new Date(d.setDate(diff))
  }

  // Função para obter os dias da semana
  const getWeekDays = (startDate: Date) => {
    const days = []
    for (let i = 0; i < 7; i++) {
      const day = new Date(startDate)
      day.setDate(startDate.getDate() + i)
      days.push(day)
    }
    return days
  }

  // Função para filtrar eventos por dia
  const getEventsForDay = (date: Date) => {
    return events.filter((event) => {
      const eventDate = new Date(event.data)
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      )
    })
  }

  const weekStart = getWeekStart(currentWeek)
  const weekDays = getWeekDays(weekStart)
  const dayNames = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"]

  const navigateWeek = (direction: "prev" | "next") => {
    const newDate = new Date(currentWeek)
    newDate.setDate(currentWeek.getDate() + (direction === "next" ? 7 : -7))
    setCurrentWeek(newDate)
  }

  const goToToday = () => {
    setCurrentWeek(new Date())
  }

  const formatWeekRange = () => {
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekStart.getDate() + 6)

    const startMonth = weekStart.toLocaleDateString("pt-BR", { month: "short" })
    const endMonth = weekEnd.toLocaleDateString("pt-BR", { month: "short" })
    const year = weekStart.getFullYear()

    if (weekStart.getMonth() === weekEnd.getMonth()) {
      return `${weekStart.getDate()} - ${weekEnd.getDate()} de ${startMonth} ${year}`
    } else {
      return `${weekStart.getDate()} de ${startMonth} - ${weekEnd.getDate()} de ${endMonth} ${year}`
    }
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Agenda Semanal</h1>
          <p className="text-muted-foreground">Visualize seus eventos organizados por semana</p>
        </div>
        <Button onClick={goToToday} variant="outline" className="gap-2 bg-transparent">
          <CalendarIcon className="h-4 w-4" />
          Hoje
        </Button>
      </div>

      {/* Week Navigation */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button variant="outline" size="sm" onClick={() => navigateWeek("prev")} className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Semana Anterior
            </Button>

            <CardTitle className="text-xl font-semibold">{formatWeekRange()}</CardTitle>

            <Button variant="outline" size="sm" onClick={() => navigateWeek("next")} className="gap-2">
              Próxima Semana
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Calendar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {weekDays.map((day, index) => {
          const dayEvents = getEventsForDay(day)
          const isToday =
            day.getDate() === new Date().getDate() &&
            day.getMonth() === new Date().getMonth() &&
            day.getFullYear() === new Date().getFullYear()

          return (
            <Card
              key={day.toISOString()}
              className={cn(
                "min-h-[300px] transition-all duration-200",
                isToday && "ring-2 ring-blue-500 ring-offset-2 ring-offset-background",
              )}
            >
              <CardHeader className="pb-3">
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground">{dayNames[index]}</p>
                  <p className={cn("text-2xl font-bold", isToday ? "text-blue-600" : "text-foreground")}>
                    {day.getDate()}
                  </p>
                </div>
              </CardHeader>

              <CardContent className="pt-0 space-y-2">
                {dayEvents.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">Nenhum evento</p>
                ) : (
                  dayEvents.map((event) => (
                    <div
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className="p-3 rounded-lg border border-border hover:bg-accent cursor-pointer transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm font-medium text-foreground line-clamp-2">{event.nome}</h4>
                        <div className={cn("w-3 h-3 rounded-full flex-shrink-0 ml-2", getStatusColor(event.status))} />
                      </div>

                      <p className="text-xs text-muted-foreground mb-1">
                        {new Date(event.data).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>

                      <p className="text-xs text-muted-foreground line-clamp-1">{event.local}</p>

                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-medium text-green-600">
                          R$ {event.valor.toLocaleString("pt-BR")}
                        </span>
                        <span className="text-xs text-muted-foreground">{event.funcionarios} func.</span>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Event Modal */}
      {selectedEvent && (
        <EventModal event={selectedEvent} isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  )
}
