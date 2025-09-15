"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { EventQueue } from "@/components/events/event-queue"
import { EventForm } from "@/components/events/event-form"
import { WeeklyCalendar } from "@/components/calendar/weekly-calendar"
import { MonthlyReports } from "@/components/reports/monthly-reports"
import type { Event } from "@/lib/types"
import { useEvents } from "@/lib/hooks/use-events"
import { toast } from "sonner"

export default function HomePage() {
  const [currentView, setCurrentView] = useState("events")
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)

  const { events, loading, error, createEvent, updateEvent, deleteEvent } = useEvents()

  const handleSaveEvent = async (eventData: Omit<Event, "id" | "created_at" | "updated_at">) => {
    let success = false

    if (editingEvent) {
      // Editando evento existente
      const result = await updateEvent(editingEvent.id, eventData)
      success = result !== null
      if (success) {
        toast.success("Evento atualizado com sucesso!")
      }
    } else {
      // Criando novo evento
      const result = await createEvent(eventData)
      success = result !== null
      if (success) {
        toast.success("Evento criado com sucesso!")
      }
    }

    if (success) {
      setEditingEvent(null)
      setCurrentView("events")
    } else {
      toast.error("Erro ao salvar evento. Tente novamente.")
    }
  }

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event)
    setCurrentView("edit-event")
  }

  const handleDeleteEvent = async (eventId: number) => {
    const success = await deleteEvent(eventId)
    if (success) {
      toast.success("Evento deletado com sucesso!")
    } else {
      toast.error("Erro ao deletar evento. Tente novamente.")
    }
  }

  const handleCancelForm = () => {
    setEditingEvent(null)
    setCurrentView("events")
  }

  if (loading && events.length === 0) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Carregando eventos...</p>
          </div>
        </main>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-destructive mb-4">Erro: {error}</p>
            <p className="text-muted-foreground text-sm">
              Verifique se o MySQL está rodando e as configurações estão corretas.
            </p>
          </div>
        </main>
      </div>
    )
  }

  const renderContent = () => {
    switch (currentView) {
      case "events":
        return <EventQueue events={events} onEditEvent={handleEditEvent} onDeleteEvent={handleDeleteEvent} />
      case "calendar":
        return <WeeklyCalendar events={events} />
      case "reports":
        return <MonthlyReports />
      case "new-event":
        return <EventForm onSave={handleSaveEvent} onCancel={handleCancelForm} />
      case "edit-event":
        return <EventForm event={editingEvent || undefined} onSave={handleSaveEvent} onCancel={handleCancelForm} />
      default:
        return <EventQueue events={events} onEditEvent={handleEditEvent} onDeleteEvent={handleDeleteEvent} />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <main className="flex-1 overflow-auto">{renderContent()}</main>
    </div>
  )
}
