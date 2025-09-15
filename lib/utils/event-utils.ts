import type { Event, EventStatus, EventStructure } from "../types"

export const getStatusColor = (status: EventStatus): string => {
  switch (status) {
    case "pendente":
      return "bg-blue-500"
    case "concluido":
      return "bg-green-500"
    case "cancelado":
      return "bg-red-500"
    default:
      return "bg-gray-500"
  }
}

export const getStatusLabel = (status: EventStatus): string => {
  switch (status) {
    case "pendente":
      return "Pendente"
    case "concluido":
      return "Concluído"
    case "cancelado":
      return "Cancelado"
    default:
      return "Desconhecido"
  }
}

export const getStructureLabel = (structure: EventStructure): string => {
  switch (structure) {
    case "P":
      return "Pequeno"
    case "M":
      return "Médio"
    case "G":
      return "Grande"
    case "XL":
      return "Extra Grande"
    default:
      return "Desconhecido"
  }
}

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export const formatDate = (date: Date | string | null | undefined): string => {
  if (!date) return "Data inválida"

  const dateObj = typeof date === "string" ? new Date(date) : date

  // Verificar se a data é válida
  if (isNaN(dateObj.getTime())) {
    return "Data inválida"
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(dateObj)
}

export const sortEventsByDate = (events: Event[]): Event[] => {
  return [...events].sort((a, b) => {
    const dateA = new Date(a.data)
    const dateB = new Date(b.data)

    // Se alguma data for inválida, colocar no final
    if (isNaN(dateA.getTime())) return 1
    if (isNaN(dateB.getTime())) return -1

    return dateA.getTime() - dateB.getTime()
  })
}

export const getUpcomingEvents = (events: Event[]): Event[] => {
  const now = new Date()
  return events.filter((event) => {
    const eventDate = new Date(event.data)
    return !isNaN(eventDate.getTime()) && eventDate >= now && event.status === "pendente"
  })
}
