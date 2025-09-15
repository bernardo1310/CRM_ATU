"use client"

import { useState, useEffect } from "react"
import type { Event, EventFormData } from "@/lib/types"

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Carregar eventos do banco
  const fetchEvents = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch("/api/events")

      if (!response.ok) {
        throw new Error("Falha ao carregar eventos")
      }

      const data = await response.json()
      setEvents(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido")
      console.error("Erro ao carregar eventos:", err)
    } finally {
      setLoading(false)
    }
  }

  // Criar novo evento
  const createEvent = async (eventData: EventFormData): Promise<Event | null> => {
    try {
      setError(null)
      const response = await fetch("/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Falha ao criar evento")
      }

      const newEvent = await response.json()
      setEvents((prev) => [...prev, newEvent])
      return newEvent
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar evento")
      console.error("Erro ao criar evento:", err)
      return null
    }
  }

  // Atualizar evento existente
  const updateEvent = async (id: number, eventData: EventFormData): Promise<Event | null> => {
    try {
      setError(null)
      const response = await fetch(`/api/events/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Falha ao atualizar evento")
      }

      const updatedEvent = await response.json()
      setEvents((prev) => prev.map((event) => (event.id === id ? updatedEvent : event)))
      return updatedEvent
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao atualizar evento")
      console.error("Erro ao atualizar evento:", err)
      return null
    }
  }

  // Deletar evento
  const deleteEvent = async (id: number): Promise<boolean> => {
    try {
      setError(null)
      const response = await fetch(`/api/events/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Falha ao deletar evento")
      }

      setEvents((prev) => prev.filter((event) => event.id !== id))
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao deletar evento")
      console.error("Erro ao deletar evento:", err)
      return false
    }
  }

  // Carregar eventos na inicialização
  useEffect(() => {
    fetchEvents()
  }, [])

  return {
    events,
    loading,
    error,
    fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent,
  }
}
