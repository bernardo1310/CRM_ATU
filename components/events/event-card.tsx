"use client"

import type { Event } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, MapPin, Users, Building2, Calendar } from "lucide-react"
import { getStatusColor, getStatusLabel, getStructureLabel, formatCurrency, formatDate } from "@/lib/utils/event-utils"
import { cn } from "@/lib/utils"

interface EventCardProps {
  event: Event
  isHighlighted?: boolean
  onEdit: (event: Event) => void
  onDelete: (eventId: number) => void // Mudando de string para number para corresponder ao tipo do banco
}

export function EventCard({ event, isHighlighted = false, onEdit, onDelete }: EventCardProps) {
  const handleEdit = () => {
    onEdit(event)
  }

  const handleDelete = () => {
    if (confirm("Tem certeza que deseja deletar este evento?")) {
      onDelete(event.id)
    }
  }

  return (
    <Card
      className={cn("transition-all duration-200 hover:shadow-lg", isHighlighted && "bg-blue-50 dark:bg-blue-950/20")}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-foreground">{event.nome}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{event.local}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={cn("text-white", getStatusColor(event.status))}>{getStatusLabel(event.status)}</Badge>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground">{formatDate(event.data)}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-green-600 font-medium">{formatCurrency(event.valor)}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground">{event.funcionarios} funcionários</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground">{getStructureLabel(event.estrutura)}</span>
          </div>
        </div>

        {event.observacoes && <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{event.observacoes}</p>}

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Lucro estimado:{" "}
            <span className="text-green-600 font-medium">{formatCurrency(event.valor - event.gastos)}</span>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleEdit} className="gap-2 bg-transparent">
              <Edit className="h-4 w-4" />
              Editar
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDelete}
              className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 bg-transparent"
            >
              <Trash2 className="h-4 w-4" />
              Deletar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
