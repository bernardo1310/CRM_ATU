import { type NextRequest, NextResponse } from "next/server"
import type { MonthlyReport } from "@/lib/types"
import { executeQuery, mapRowToEvent } from "@/lib/db-utils"

export async function GET(request: NextRequest) {
  try {
    console.log("[v0] API /reports/monthly iniciada")

    const { searchParams } = new URL(request.url)
    const month = searchParams.get("month")
    const year = searchParams.get("year")

    console.log("[v0] Parâmetros recebidos:", { month, year })

    if (!month || !year) {
      return NextResponse.json({ error: "Parâmetros obrigatórios: month e year" }, { status: 400 })
    }

    const monthNum = Number.parseInt(month)
    const yearNum = Number.parseInt(year)

    if (isNaN(monthNum) || isNaN(yearNum) || monthNum < 1 || monthNum > 12) {
      return NextResponse.json({ error: "Mês deve ser entre 1-12 e ano deve ser válido" }, { status: 400 })
    }

    // Calcular primeiro e último dia do mês
    const startDate = new Date(yearNum, monthNum - 1, 1)
    const endDate = new Date(yearNum, monthNum, 0, 23, 59, 59)

    console.log("[v0] Período de busca:", { startDate, endDate })

    const metricsQuery = `
      SELECT 
        COUNT(*) as total_eventos,
        COUNT(CASE WHEN status = 'concluido' THEN 1 END) as eventos_realizados,
        COALESCE(SUM(CASE WHEN status = 'concluido' THEN valor ELSE 0 END), 0) as receita_total,
        COALESCE(SUM(CASE WHEN status = 'concluido' THEN gastos ELSE 0 END), 0) as gastos_total
      FROM eventos 
      WHERE data BETWEEN ? AND ?
    `

    console.log("[v0] Executando query de métricas...")
    const metricsResult = (await executeQuery(metricsQuery, [startDate, endDate])) as any[]
    console.log("[v0] Resultado das métricas:", metricsResult)

    const metrics = metricsResult[0]

    const receitaTotal = Number(metrics.receita_total)
    const gastosTotal = Number(metrics.gastos_total)
    const eventosRealizados = Number(metrics.eventos_realizados)
    const margemLucro = receitaTotal - gastosTotal

    console.log("[v0] Métricas calculadas:", { receitaTotal, gastosTotal, eventosRealizados, margemLucro })

    const monthNames = [
      "Janeiro",
      "Fevereiro",
      "Março",
      "Abril",
      "Maio",
      "Junho",
      "Julho",
      "Agosto",
      "Setembro",
      "Outubro",
      "Novembro",
      "Dezembro",
    ]

    const report: MonthlyReport = {
      receitaTotal,
      gastosTotal,
      eventosRealizados,
      margemLucro,
      mes: monthNames[monthNum - 1],
      ano: yearNum,
    }

    console.log("[v0] Executando query de eventos...")
    const eventsQuery = `
      SELECT * FROM eventos 
      WHERE data BETWEEN ? AND ? 
      ORDER BY data DESC 
      LIMIT 50
    `
    const eventsRows = (await executeQuery(eventsQuery, [startDate, endDate])) as any[]
    console.log("[v0] Eventos encontrados:", eventsRows.length)

    const events = eventsRows.map(mapRowToEvent)

    console.log("[v0] Relatório gerado com sucesso")
    return NextResponse.json({
      report,
      events,
      totalEvents: Number(metrics.total_eventos),
    })
  } catch (error) {
    console.error("[v0] Erro na API GET /reports/monthly:", error)
    return NextResponse.json({ error: "Erro ao gerar relatório" }, { status: 500 })
  }
}
