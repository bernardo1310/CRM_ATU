import { executeQuery } from "../database"
import type { Event, EventFormData, EventStatus } from "../types"

// Converter row do MySQL para objeto Event
function mapRowToEvent(row: any): Event {
  return {
    id: row.id,
    nome: row.nome,
    local: row.local,
    data: new Date(row.data),
    valor: Number.parseFloat(row.valor),
    gastos: Number.parseFloat(row.gastos),
    funcionarios: row.funcionarios,
    estrutura: row.estrutura,
    observacoes: row.observacoes,
    status: row.status,
    created_at: row.created_at ? new Date(row.created_at) : undefined,
    updated_at: row.updated_at ? new Date(row.updated_at) : undefined,
  }
}

// Buscar todos os eventos
export async function getAllEvents(): Promise<Event[]> {
  try {
    const rows = (await executeQuery("SELECT * FROM eventos ORDER BY data ASC")) as any[]

    return rows.map(mapRowToEvent)
  } catch (error) {
    console.error("Erro ao buscar eventos:", error)
    throw new Error("Falha ao carregar eventos")
  }
}

// Buscar evento por ID
export async function getEventById(id: number): Promise<Event | null> {
  try {
    const rows = (await executeQuery("SELECT * FROM eventos WHERE id = ?", [id])) as any[]

    if (rows.length === 0) return null
    return mapRowToEvent(rows[0])
  } catch (error) {
    console.error("Erro ao buscar evento:", error)
    throw new Error("Falha ao carregar evento")
  }
}

// Criar novo evento
export async function createEvent(eventData: EventFormData): Promise<Event> {
  try {
    const result = (await executeQuery(
      `INSERT INTO eventos (nome, local, data, valor, gastos, funcionarios, estrutura, observacoes, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        eventData.nome,
        eventData.local,
        eventData.data,
        eventData.valor,
        eventData.gastos,
        eventData.funcionarios,
        eventData.estrutura,
        eventData.observacoes || null,
        eventData.status,
      ],
    )) as any

    const newEvent = await getEventById(result.insertId)
    if (!newEvent) throw new Error("Falha ao recuperar evento criado")

    return newEvent
  } catch (error) {
    console.error("Erro ao criar evento:", error)
    throw new Error("Falha ao criar evento")
  }
}

// Atualizar evento
export async function updateEvent(id: number, eventData: EventFormData): Promise<Event> {
  try {
    await executeQuery(
      `UPDATE eventos SET 
       nome = ?, local = ?, data = ?, valor = ?, gastos = ?, 
       funcionarios = ?, estrutura = ?, observacoes = ?, status = ?
       WHERE id = ?`,
      [
        eventData.nome,
        eventData.local,
        eventData.data,
        eventData.valor,
        eventData.gastos,
        eventData.funcionarios,
        eventData.estrutura,
        eventData.observacoes || null,
        eventData.status,
        id,
      ],
    )

    const updatedEvent = await getEventById(id)
    if (!updatedEvent) throw new Error("Evento não encontrado após atualização")

    return updatedEvent
  } catch (error) {
    console.error("Erro ao atualizar evento:", error)
    throw new Error("Falha ao atualizar evento")
  }
}

// Deletar evento
export async function deleteEvent(id: number): Promise<boolean> {
  try {
    const result = (await executeQuery("DELETE FROM eventos WHERE id = ?", [id])) as any

    return result.affectedRows > 0
  } catch (error) {
    console.error("Erro ao deletar evento:", error)
    throw new Error("Falha ao deletar evento")
  }
}

// Buscar eventos por status
export async function getEventsByStatus(status: EventStatus): Promise<Event[]> {
  try {
    const rows = (await executeQuery("SELECT * FROM eventos WHERE status = ? ORDER BY data ASC", [status])) as any[]

    return rows.map(mapRowToEvent)
  } catch (error) {
    console.error("Erro ao buscar eventos por status:", error)
    throw new Error("Falha ao carregar eventos")
  }
}

// Buscar eventos por período (para relatórios)
export async function getEventsByDateRange(startDate: Date, endDate: Date): Promise<Event[]> {
  try {
    const rows = (await executeQuery("SELECT * FROM eventos WHERE data BETWEEN ? AND ? ORDER BY data ASC", [
      startDate,
      endDate,
    ])) as any[]

    return rows.map(mapRowToEvent)
  } catch (error) {
    console.error("Erro ao buscar eventos por período:", error)
    throw new Error("Falha ao carregar eventos")
  }
}
