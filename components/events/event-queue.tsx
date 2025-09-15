"use client"
import type { Event } from "@/lib/types"
import { EventCard } from "./event-card"
import { sortEventsByDate, getUpcomingEvents } from "@/lib/utils/event-utils"

interface EventQueueProps {
  events: Event[]
  onEditEvent: (event: Event) => void
  onDeleteEvent: (eventId: number) => void // Mudando de string para number para corresponder ao tipo do banco
}

export function EventQueue({ events, onEditEvent, onDeleteEvent }: EventQueueProps) {
  const upcomingEvents = getUpcomingEvents(events)
  const sortedEvents = sortEventsByDate(events)
  const nextEvent = upcomingEvents[0]

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Fila de Eventos</h1>
        <p className="text-muted-foreground">Gerencie todos os seus eventos em ordem cronológica</p>
      </div>

      {/* Next Event Highlight */}
      {nextEvent && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Próximo Evento</h2>
          <div className="ring-2 ring-blue-500 ring-offset-2 ring-offset-background rounded-lg">
            <EventCard event={nextEvent} isHighlighted onEdit={onEditEvent} onDelete={onDeleteEvent} />
          </div>
        </div>
      )}

      {/* All Events */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Todos os Eventos</h2>
        {sortedEvents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Nenhum evento encontrado</p>
            <p className="text-muted-foreground text-sm mt-2">Clique em "Novo Evento" para criar seu primeiro evento</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {sortedEvents.map((event) => (
              <EventCard key={event.id} event={event} onEdit={onEditEvent} onDelete={onDeleteEvent} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
