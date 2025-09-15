"use client"

import { useState } from "react"
import type { MonthlyReport, Event } from "@/lib/types"

interface ReportData {
  report: MonthlyReport
  events: Event[]
}

export function useReports() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchMonthlyReport = async (month: number, year: number): Promise<ReportData | null> => {
    try {
      console.log("[v0] Iniciando busca de relatório:", { month, year })
      setLoading(true)
      setError(null)

      const url = `/api/reports/monthly?month=${month}&year=${year}`
      console.log("[v0] URL da requisição:", url)

      const response = await fetch(url)
      console.log("[v0] Status da resposta:", response.status)

      if (!response.ok) {
        const errorData = await response.json()
        console.log("[v0] Erro na resposta:", errorData)
        throw new Error(errorData.error || "Falha ao carregar relatório")
      }

      const data = await response.json()
      console.log("[v0] Dados recebidos:", data)
      return data
    } catch (err) {
      console.error("[v0] Erro no hook useReports:", err)
      setError(err instanceof Error ? err.message : "Erro ao carregar relatório")
      return null
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    error,
    fetchMonthlyReport,
  }
}
