"use client"

import type { Event } from "@/lib/types"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, MapPin, DollarSign, Users, Building2, FileText, TrendingUp } from "lucide-react"
import { getStatusColor, getStatusLabel, getStructureLabel, formatCurrency, formatDate } from "@/lib/utils/event-utils"
import { cn } from "@/lib/utils"

interface EventModalProps {
  event: Event
  isOpen: boolean
  onClose: () => void
}

export function EventModal({ event, isOpen, onClose }: EventModalProps) {
  const lucro = event.valor - event.gastos
  const margemLucro = event.valor > 0 ? ((lucro / event.valor) * 100).toFixed(1) : "0"

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <DialogTitle className="text-2xl font-bold text-foreground">{event.nome}</DialogTitle>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{event.local}</span>
              </div>
            </div>
            <Badge className={cn("text-white", getStatusColor(event.status))}>{getStatusLabel(event.status)}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Data e Hora */}
          <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
            <Calendar className="h-5 w-5 text-blue-600" />
            <div>
              <p className="font-medium text-foreground">Data e Hora</p>
              <p className="text-sm text-muted-foreground">{formatDate(event.data)}</p>
            </div>
          </div>

          {/* Informações Financeiras */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Informações Financeiras
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <p className="text-sm text-muted-foreground">Receita</p>
                <p className="text-xl font-bold text-green-600">{formatCurrency(event.valor)}</p>
              </div>

              <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                <p className="text-sm text-muted-foreground">Gastos</p>
                <p className="text-xl font-bold text-red-600">{formatCurrency(event.gastos)}</p>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <p className="text-sm text-muted-foreground">Lucro</p>
                <p className={cn("text-xl font-bold", lucro >= 0 ? "text-green-600" : "text-red-600")}>
                  {formatCurrency(lucro)}
                </p>
                <p className="text-xs text-muted-foreground">Margem: {margemLucro}%</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Recursos e Estrutura */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Recursos e Estrutura
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium text-foreground">Funcionários</p>
                  <p className="text-sm text-muted-foreground">
                    {event.funcionarios} pessoa{event.funcionarios !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Building2 className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-medium text-foreground">Estrutura</p>
                  <p className="text-sm text-muted-foreground">{getStructureLabel(event.estrutura)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Observações */}
          {event.observacoes && (
            <>
              <Separator />
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Observações
                </h3>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-foreground whitespace-pre-wrap">{event.observacoes}</p>
                </div>
              </div>
            </>
          )}

          {/* Métricas Rápidas */}
          <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <h3 className="font-semibold text-foreground">Resumo do Evento</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-blue-600">{event.funcionarios}</p>
                <p className="text-xs text-muted-foreground">Funcionários</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-600">{event.estrutura}</p>
                <p className="text-xs text-muted-foreground">Estrutura</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{margemLucro}%</p>
                <p className="text-xs text-muted-foreground">Margem</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-600">
                  {Math.ceil((new Date(event.data).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
                </p>
                <p className="text-xs text-muted-foreground">Dias restantes</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
