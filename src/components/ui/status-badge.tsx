import { cn } from '@/lib/utils';
import type { EstadoLicitacion } from '@/types/licitacion';

interface StatusBadgeProps {
  status: EstadoLicitacion;
  className?: string;
}

const statusConfig: Record<EstadoLicitacion, { label: string; className: string }> = {
  INGRESO: { label: 'Ingreso', className: 'status-ingreso' },
  ABIERTO: { label: 'Abierto', className: 'status-abierto' },
  CERRADO: { label: 'Cerrado', className: 'status-cerrado' },
  ADJUDICADO: { label: 'Adjudicado', className: 'status-adjudicado' },
  DERIVADO: { label: 'Derivado', className: 'status-derivado' },
  DESIERTO: { label: 'Desierto', className: 'status-desierto' },
  EN_CONTRATO: { label: 'En Contrato', className: 'status-contrato' },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span className={cn('status-badge', config.className, className)}>
      {config.label}
    </span>
  );
}

export function getStatusColor(status: EstadoLicitacion): string {
  const colors: Record<EstadoLicitacion, string> = {
    INGRESO: 'hsl(var(--status-ingreso))',
    ABIERTO: 'hsl(var(--status-abierto))',
    CERRADO: 'hsl(var(--status-cerrado))',
    ADJUDICADO: 'hsl(var(--status-adjudicado))',
    DERIVADO: 'hsl(var(--status-derivado))',
    DESIERTO: 'hsl(var(--status-desierto))',
    EN_CONTRATO: 'hsl(var(--status-contrato))',
  };
  return colors[status];
}
