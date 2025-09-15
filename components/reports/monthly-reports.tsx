"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, TrendingDown, DollarSign, Calendar, Target, ChevronLeft, ChevronRight } from "lucide-react"
import { formatCurrency } from "@/lib/utils/event-utils"
import { cn } from "@/lib/utils"
import { useReports } from "@/lib/hooks/use-reports"
import type { MonthlyReport, Event } from "@/lib/types"

interface MonthlyData extends MonthlyReport {
  eventosPendentes: number
  eventosCancelados: number
  lucroTotal: number
}

export function MonthlyReports() {
  const currentDate = new Date()
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear())
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth())
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([])
  const [yearlyEvents, setYearlyEvents] = useState<Event[]>([])

  const { loading, error, fetchMonthlyReport } = useReports()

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

  useEffect(() => {
    const loadYearData = async () => {
      const yearData: MonthlyData[] = []
      const allEvents: Event[] = []

      for (let month = 1; month <= 12; month++) {
        const reportData = await fetchMonthlyReport(month, selectedYear)
        if (reportData) {
          const { report, events } = reportData

          // Calcular dados adicionais
          const eventosPendentes = events.filter((e) => e.status === "pendente").length
          const eventosCancelados = events.filter((e) => e.status === "cancelado").length
          const lucroTotal = report.receitaTotal - report.gastosTotal

          yearData.push({
            ...report,
            eventosPendentes,
            eventosCancelados,
            lucroTotal,
          })

          allEvents.push(...events)
        } else {
          // Mês sem dados
          yearData.push({
            mes: monthNames[month - 1],
            ano: selectedYear,
            receitaTotal: 0,
            gastosTotal: 0,
            eventosRealizados: 0,
            eventosPendentes: 0,
            eventosCancelados: 0,
            margemLucro: 0,
            lucroTotal: 0,
          })
        }
      }

      setMonthlyData(yearData)
      setYearlyEvents(allEvents)
    }

    loadYearData()
  }, [selectedYear, fetchMonthlyReport])

  const currentMonthData = monthlyData[selectedMonth]
  const previousMonthData = selectedMonth > 0 ? monthlyData[selectedMonth - 1] : null

  // Dados para gráficos
  const chartData = monthlyData.filter((data) => data.eventosRealizados > 0)

  const pieData = currentMonthData
    ? [
        { name: "Receita", value: currentMonthData.receitaTotal, color: "#10b981" },
        { name: "Gastos", value: currentMonthData.gastosTotal, color: "#ef4444" },
      ]
    : []

  const statusData = currentMonthData
    ? [
        { name: "Realizados", value: currentMonthData.eventosRealizados, color: "#10b981" },
        { name: "Pendentes", value: currentMonthData.eventosPendentes, color: "#3b82f6" },
        { name: "Cancelados", value: currentMonthData.eventosCancelados, color: "#ef4444" },
      ]
    : []

  const navigateMonth = (direction: "prev" | "next") => {
    if (direction === "next") {
      if (selectedMonth === 11) {
        setSelectedMonth(0)
        setSelectedYear(selectedYear + 1)
      } else {
        setSelectedMonth(selectedMonth + 1)
      }
    } else {
      if (selectedMonth === 0) {
        setSelectedMonth(11)
        setSelectedYear(selectedYear - 1)
      } else {
        setSelectedMonth(selectedMonth - 1)
      }
    }
  }

  const getPercentageChange = (current: number, previous: number) => {
    if (previous === 0) return current > 0 ? 100 : 0
    return ((current - previous) / previous) * 100
  }

  // Anos disponíveis baseados nos eventos
  const availableYears = Array.from(new Set(yearlyEvents.map((event) => new Date(event.data).getFullYear()))).sort(
    (a, b) => b - a,
  )

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando relatórios...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Erro: {error}</p>
          <p className="text-muted-foreground text-sm">
            Verifique se o MySQL está rodando e as configurações estão corretas.
          </p>
        </div>
      </div>
    )
  }

  if (!currentMonthData) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Carregando dados do mês...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Relatórios Mensais</h1>
          <p className="text-muted-foreground">Acompanhe o desempenho financeiro dos seus eventos</p>
        </div>

        <div className="flex items-center gap-4">
          <Select value={selectedYear.toString()} onValueChange={(value) => setSelectedYear(Number.parseInt(value))}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {availableYears.length > 0 ? (
                availableYears.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))
              ) : (
                <SelectItem value={currentDate.getFullYear().toString()}>{currentDate.getFullYear()}</SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Month Navigation */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")} className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Mês Anterior
            </Button>

            <CardTitle className="text-xl font-semibold">
              {monthNames[selectedMonth]} {selectedYear}
            </CardTitle>

            <Button variant="outline" size="sm" onClick={() => navigateMonth("next")} className="gap-2">
              Próximo Mês
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Receita Total</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(currentMonthData.receitaTotal)}</p>
                {previousMonthData && (
                  <div className="flex items-center gap-1 mt-1">
                    {getPercentageChange(currentMonthData.receitaTotal, previousMonthData.receitaTotal) >= 0 ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                    <span
                      className={cn(
                        "text-xs font-medium",
                        getPercentageChange(currentMonthData.receitaTotal, previousMonthData.receitaTotal) >= 0
                          ? "text-green-600"
                          : "text-red-600",
                      )}
                    >
                      {Math.abs(
                        getPercentageChange(currentMonthData.receitaTotal, previousMonthData.receitaTotal),
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                )}
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Gastos Total</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(currentMonthData.gastosTotal)}</p>
                {previousMonthData && (
                  <div className="flex items-center gap-1 mt-1">
                    {getPercentageChange(currentMonthData.gastosTotal, previousMonthData.gastosTotal) >= 0 ? (
                      <TrendingUp className="h-3 w-3 text-red-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-green-600" />
                    )}
                    <span
                      className={cn(
                        "text-xs font-medium",
                        getPercentageChange(currentMonthData.gastosTotal, previousMonthData.gastosTotal) >= 0
                          ? "text-red-600"
                          : "text-green-600",
                      )}
                    >
                      {Math.abs(
                        getPercentageChange(currentMonthData.gastosTotal, previousMonthData.gastosTotal),
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                )}
              </div>
              <TrendingDown className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Eventos Realizados</p>
                <p className="text-2xl font-bold text-blue-600">{currentMonthData.eventosRealizados}</p>
                {previousMonthData && (
                  <div className="flex items-center gap-1 mt-1">
                    {getPercentageChange(currentMonthData.eventosRealizados, previousMonthData.eventosRealizados) >=
                    0 ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                    <span
                      className={cn(
                        "text-xs font-medium",
                        getPercentageChange(currentMonthData.eventosRealizados, previousMonthData.eventosRealizados) >=
                          0
                          ? "text-green-600"
                          : "text-red-600",
                      )}
                    >
                      {Math.abs(
                        getPercentageChange(currentMonthData.eventosRealizados, previousMonthData.eventosRealizados),
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                )}
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Margem de Lucro</p>
                <p
                  className={cn(
                    "text-2xl font-bold",
                    currentMonthData.margemLucro >= 0 ? "text-green-600" : "text-red-600",
                  )}
                >
                  {currentMonthData.margemLucro.toFixed(1)}%
                </p>
                <p className="text-sm text-muted-foreground mt-1">{formatCurrency(currentMonthData.lucroTotal)}</p>
              </div>
              <Target className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue vs Expenses Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Receita vs Gastos por Mês</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`} />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value), ""]}
                  labelStyle={{ color: "hsl(var(--foreground))" }}
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="receitaTotal" fill="#10b981" name="Receita" />
                <Bar dataKey="gastosTotal" fill="#ef4444" name="Gastos" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Financial Distribution Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição Financeira - {monthNames[selectedMonth]}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>
            Status dos Eventos - {monthNames[selectedMonth]} {selectedYear}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {statusData.map((status) => (
              <div key={status.name} className="text-center p-4 rounded-lg border border-border">
                <div
                  className={cn("w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center")}
                  style={{ backgroundColor: `${status.color}20` }}
                >
                  <span className="text-2xl font-bold" style={{ color: status.color }}>
                    {status.value}
                  </span>
                </div>
                <p className="font-medium text-foreground">{status.name}</p>
                <p className="text-sm text-muted-foreground">
                  {status.value} evento{status.value !== 1 ? "s" : ""}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Annual Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumo Anual {selectedYear}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(monthlyData.reduce((sum, data) => sum + data.receitaTotal, 0))}
              </p>
              <p className="text-sm text-muted-foreground">Receita Total</p>
            </div>

            <div className="text-center p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(monthlyData.reduce((sum, data) => sum + data.gastosTotal, 0))}
              </p>
              <p className="text-sm text-muted-foreground">Gastos Totais</p>
            </div>

            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">
                {monthlyData.reduce((sum, data) => sum + data.eventosRealizados, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Eventos Realizados</p>
            </div>

            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
              <p className="text-2xl font-bold text-purple-600">
                {formatCurrency(monthlyData.reduce((sum, data) => sum + data.lucroTotal, 0))}
              </p>
              <p className="text-sm text-muted-foreground">Lucro Total</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
