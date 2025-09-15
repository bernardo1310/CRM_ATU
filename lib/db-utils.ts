import { executeQuery as dbExecuteQuery } from "./database"
import type { Event } from "./types"

// Re-export executeQuery para uso em outros arquivos
export const executeQuery = dbExecuteQuery

// Converter row do MySQL para objeto Event
export function mapRowToEvent(row: any): Event {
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
