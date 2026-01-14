import { CheckCircle2, Clock, AlertCircle, FileText, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TimelineEvent, EstadoLicitacion } from '@/types/licitacion';
import { getStatusColor } from '@/components/ui/status-badge';

interface TimelineViewProps {
  events: TimelineEvent[];
  className?: string;
}

const iconMap = {
  HITO: FileText,
  GESTION: ArrowRight,
  ALERTA: AlertCircle,
  ESTADO: CheckCircle2,
};

export function TimelineView({ events, className }: TimelineViewProps) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <Clock className="w-12 h-12 mb-3 opacity-50" />
        <p>No hay eventos en la línea de tiempo</p>
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {events.map((event, index) => {
        const Icon = iconMap[event.tipo] || CheckCircle2;
        const isLast = index === events.length - 1;
        const statusColor = event.estado ? getStatusColor(event.estado) : 'hsl(var(--primary))';

        return (
          <div key={event.id} className="relative flex gap-4 pb-8">
            {/* Connector Line */}
            {!isLast && (
              <div 
                className="absolute left-4 top-8 w-0.5 h-full -ml-px bg-border"
                style={{ backgroundColor: 'hsl(var(--border))' }}
              />
            )}

            {/* Icon */}
            <div 
              className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full ring-4 ring-background"
              style={{ backgroundColor: statusColor }}
            >
              <Icon className="w-4 h-4 text-white" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-medium text-foreground">{event.titulo}</h4>
                <span 
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ 
                    backgroundColor: `${statusColor}20`,
                    color: statusColor
                  }}
                >
                  {event.tipo}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {event.descripcion}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {new Date(event.fecha).toLocaleDateString('es-CL', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Línea de tiempo horizontal para estados
interface StatusTimelineProps {
  currentStatus: EstadoLicitacion;
}

const statusOrder: EstadoLicitacion[] = [
  'INGRESO',
  'ABIERTO',
  'CERRADO',
  'ADJUDICADO',
  'EN_CONTRATO',
];

const statusLabels: Record<EstadoLicitacion, string> = {
  INGRESO: 'Ingreso',
  ABIERTO: 'Abierto',
  CERRADO: 'Cerrado',
  ADJUDICADO: 'Adjudicado',
  DERIVADO: 'Derivado',
  DESIERTO: 'Desierto',
  EN_CONTRATO: 'Contrato',
};

export function StatusTimeline({ currentStatus }: StatusTimelineProps) {
  const currentIndex = statusOrder.indexOf(currentStatus);

  return (
    <div className="relative">
      {/* Progress bar background */}
      <div className="absolute top-4 left-0 right-0 h-1 bg-muted rounded-full" />
      
      {/* Active progress bar */}
      <div 
        className="absolute top-4 left-0 h-1 bg-primary rounded-full transition-all duration-500"
        style={{ 
          width: `${((currentIndex + 1) / statusOrder.length) * 100}%` 
        }}
      />

      {/* Steps */}
      <div className="relative flex justify-between">
        {statusOrder.map((status, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={status} className="flex flex-col items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300",
                  isCompleted
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground",
                  isCurrent && "ring-4 ring-primary/30 scale-110"
                )}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span 
                className={cn(
                  "mt-2 text-xs font-medium",
                  isCompleted ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {statusLabels[status]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
