import { type NextRequest, NextResponse } from "next/server"
import { getEventById, updateEvent, deleteEvent } from "@/lib/services/event-service"
import type { EventFormData } from "@/lib/types"

// GET - Buscar evento por ID
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 })
    }

    const event = await getEventById(id)
    if (!event) {
      return NextResponse.json({ error: "Evento não encontrado" }, { status: 404 })
    }

    return NextResponse.json(event)
  } catch (error) {
    console.error("Erro na API GET /events/[id]:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

// PUT - Atualizar evento
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 })
    }

    const body = await request.json()

    // Validação básica dos campos obrigatórios
    const requiredFields = ["nome", "local", "data", "valor", "gastos", "funcionarios", "estrutura", "status"]
    for (const field of requiredFields) {
      if (!body[field] && body[field] !== 0) {
        return NextResponse.json({ error: `Campo obrigatório: ${field}` }, { status: 400 })
      }
    }

    // Converter data string para Date object
    const eventData: EventFormData = {
      ...body,
      data: new Date(body.data),
      valor: Number.parseFloat(body.valor),
      gastos: Number.parseFloat(body.gastos),
      funcionarios: Number.parseInt(body.funcionarios),
    }

    const updatedEvent = await updateEvent(id, eventData)
    return NextResponse.json(updatedEvent)
  } catch (error) {
    console.error("Erro na API PUT /events/[id]:", error)
    return NextResponse.json({ error: "Erro ao atualizar evento" }, { status: 500 })
  }
}

// DELETE - Deletar evento
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 })
    }

    const success = await deleteEvent(id)
    if (!success) {
      return NextResponse.json({ error: "Evento não encontrado" }, { status: 404 })
    }

    return NextResponse.json({ message: "Evento deletado com sucesso" })
  } catch (error) {
    console.error("Erro na API DELETE /events/[id]:", error)
    return NextResponse.json({ error: "Erro ao deletar evento" }, { status: 500 })
  }
}
