"use client"

import type React from "react"

import { useState } from "react"
import type { Event, EventStatus, EventStructure } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Save, Calendar, MapPin, DollarSign, Users, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface EventFormProps {
  event?: Event
  onSave: (event: Omit<Event, "id">) => void
  onCancel: () => void
}

export function EventForm({ event, onSave, onCancel }: EventFormProps) {
  const [formData, setFormData] = useState({
    nome: event?.nome || "",
    local: event?.local || "",
    data: event?.data ? new Date(event.data).toISOString().slice(0, 16) : "",
    valor: event?.valor || 0,
    gastos: event?.gastos || 0,
    funcionarios: event?.funcionarios || 1,
    estrutura: event?.estrutura || ("M" as EventStructure),
    observacoes: event?.observacoes || "",
    status: event?.status || ("pendente" as EventStatus),
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.nome.trim()) {
      newErrors.nome = "Nome do evento é obrigatório"
    }
    if (!formData.local.trim()) {
      newErrors.local = "Local é obrigatório"
    }
    if (!formData.data) {
      newErrors.data = "Data e hora são obrigatórias"
    }
    if (formData.valor <= 0) {
      newErrors.valor = "Valor deve ser maior que zero"
    }
    if (formData.gastos < 0) {
      newErrors.gastos = "Gastos não podem ser negativos"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    const eventData = {
      ...formData,
      data: new Date(formData.data),
      valor: Number(formData.valor),
      gastos: Number(formData.gastos),
    }

    onSave(eventData)
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const funcionariosOptions = [1, 2, 3, 4, 5]
  const estruturaOptions: { value: EventStructure; label: string }[] = [
    { value: "P", label: "Pequeno" },
    { value: "M", label: "Médio" },
    { value: "G", label: "Grande" },
    { value: "XL", label: "Extra Grande" },
  ]
  const statusOptions: { value: EventStatus; label: string; color: string }[] = [
    { value: "pendente", label: "Pendente", color: "bg-blue-500" },
    { value: "concluido", label: "Concluído", color: "bg-green-500" },
    { value: "cancelado", label: "Cancelado", color: "bg-red-500" },
  ]

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" size="sm" onClick={onCancel} className="gap-2 bg-transparent">
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">{event ? "Editar Evento" : "Novo Evento"}</h1>
          <p className="text-muted-foreground">
            {event ? "Atualize as informações do evento" : "Preencha os dados do novo evento"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Informações Básicas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Informações Básicas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome do Evento *</Label>
                <Input
                  id="nome"
                  value={formData.nome}
                  onChange={(e) => handleInputChange("nome", e.target.value)}
                  placeholder="Ex: Casamento João & Maria"
                  className={errors.nome ? "border-red-500" : ""}
                />
                {errors.nome && <p className="text-sm text-red-500">{errors.nome}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="local">Local *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="local"
                    value={formData.local}
                    onChange={(e) => handleInputChange("local", e.target.value)}
                    placeholder="Ex: Fazenda Vista Alegre"
                    className={cn("pl-10", errors.local ? "border-red-500" : "")}
                  />
                </div>
                {errors.local && <p className="text-sm text-red-500">{errors.local}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="data">Data e Hora *</Label>
              <Input
                id="data"
                type="datetime-local"
                value={formData.data}
                onChange={(e) => handleInputChange("data", e.target.value)}
                className={errors.data ? "border-red-500" : ""}
              />
              {errors.data && <p className="text-sm text-red-500">{errors.data}</p>}
            </div>
          </CardContent>
        </Card>

        {/* Valores Financeiros */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Valores Financeiros
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="valor">Receita Prevista (R$) *</Label>
                <Input
                  id="valor"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.valor}
                  onChange={(e) => handleInputChange("valor", e.target.value)}
                  placeholder="0,00"
                  className={errors.valor ? "border-red-500" : ""}
                />
                {errors.valor && <p className="text-sm text-red-500">{errors.valor}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="gastos">Gastos Estimados (R$)</Label>
                <Input
                  id="gastos"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.gastos}
                  onChange={(e) => handleInputChange("gastos", e.target.value)}
                  placeholder="0,00"
                  className={errors.gastos ? "border-red-500" : ""}
                />
                {errors.gastos && <p className="text-sm text-red-500">{errors.gastos}</p>}
              </div>
            </div>

            {/* Lucro Estimado */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Lucro Estimado:</span>
                <span
                  className={cn(
                    "text-lg font-bold",
                    formData.valor - formData.gastos >= 0 ? "text-green-600" : "text-red-600",
                  )}
                >
                  R$ {(formData.valor - formData.gastos).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recursos e Estrutura */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Recursos e Estrutura
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Número de Funcionários
              </Label>
              <div className="flex gap-2">
                {funcionariosOptions.map((num) => (
                  <Button
                    key={num}
                    type="button"
                    variant={formData.funcionarios === num ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleInputChange("funcionarios", num)}
                    className="w-12 h-12"
                  >
                    {num}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label>Estrutura do Evento</Label>
              <div className="flex gap-2 flex-wrap">
                {estruturaOptions.map((option) => (
                  <Button
                    key={option.value}
                    type="button"
                    variant={formData.estrutura === option.value ? "default" : "outline"}
                    onClick={() => handleInputChange("estrutura", option.value)}
                    className="gap-2"
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label>Status do Evento</Label>
              <div className="flex gap-2 flex-wrap">
                {statusOptions.map((option) => (
                  <Button
                    key={option.value}
                    type="button"
                    variant={formData.status === option.value ? "default" : "outline"}
                    onClick={() => handleInputChange("status", option.value)}
                    className="gap-2"
                  >
                    <div className={cn("w-2 h-2 rounded-full", option.color)} />
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Observações */}
        <Card>
          <CardHeader>
            <CardTitle>Observações</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="observacoes">Observações Adicionais</Label>
              <Textarea
                id="observacoes"
                value={formData.observacoes}
                onChange={(e) => handleInputChange("observacoes", e.target.value)}
                placeholder="Detalhes importantes sobre o evento..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 pt-6 border-t">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Save className="h-4 w-4" />
            {event ? "Atualizar Evento" : "Criar Evento"}
          </Button>
        </div>
      </form>
    </div>
  )
}
