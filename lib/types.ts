export type EventStatus = "pendente" | "concluido" | "cancelado"
export type EventStructure = "P" | "M" | "G" | "XL"

export interface Event {
  id: number // Mudando de string para number (AUTO_INCREMENT do MySQL)
  nome: string
  local: string
  data: Date
  valor: number
  gastos: number
  funcionarios: number // 1 a 5
  estrutura: EventStructure
  observacoes?: string
  status: EventStatus
  created_at?: Date // Adicionando campos de timestamp do MySQL
  updated_at?: Date
}

export interface EventFormData {
  nome: string
  local: string
  data: Date
  valor: number
  gastos: number
  funcionarios: number
  estrutura: EventStructure
  observacoes?: string
  status: EventStatus
}

export interface MonthlyReport {
  receitaTotal: number
  gastosTotal: number
  eventosRealizados: number
  margemLucro: number
  mes: string
  ano: number
}
