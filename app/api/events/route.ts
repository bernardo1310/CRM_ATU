import { type NextRequest, NextResponse } from "next/server"
import { getAllEvents, createEvent } from "@/lib/services/event-service"
import { testConnection } from "@/lib/database"
import type { EventFormData } from "@/lib/types"

// GET - Buscar todos os eventos
export async function GET() {
  try {
    // Testar conexão primeiro
    const isConnected = await testConnection()
    if (!isConnected) {
      return NextResponse.json({ error: "Falha na conexão com o banco de dados" }, { status: 500 })
    }

    const events = await getAllEvents()
    return NextResponse.json(events)
  } catch (error) {
    console.error("Erro na API GET /events:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

// POST - Criar novo evento
export async function POST(request: NextRequest) {
  try {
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

    const newEvent = await createEvent(eventData)
    return NextResponse.json(newEvent, { status: 201 })
  } catch (error) {
    console.error("Erro na API POST /events:", error)
    return NextResponse.json({ error: "Erro ao criar evento" }, { status: 500 })
  }
}
