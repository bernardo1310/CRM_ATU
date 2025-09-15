import { type NextRequest, NextResponse } from "next/server"
import { getEventsByStatus } from "@/lib/services/event-service"
import type { EventStatus } from "@/lib/types"

// GET - Buscar eventos por status
export async function GET(request: NextRequest, { params }: { params: { status: string } }) {
  try {
    const status = params.status as EventStatus

    // Validar se o status é válido
    const validStatuses: EventStatus[] = ["pendente", "concluido", "cancelado"]
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Status inválido. Use: pendente, concluido ou cancelado" }, { status: 400 })
    }

    const events = await getEventsByStatus(status)
    return NextResponse.json(events)
  } catch (error) {
    console.error("Erro na API GET /events/status/[status]:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
