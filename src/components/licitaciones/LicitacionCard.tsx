import { Link } from 'react-router-dom';
import { Calendar, User, FileText, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { Badge } from '@/components/ui/badge';
import type { Licitacion } from '@/types/licitacion';
import { cn } from '@/lib/utils';

interface LicitacionCardProps {
  licitacion: Licitacion;
}

const tipoProcesoLabels: Record<string, string> = {
  CONVENIO_MARCO: 'Convenio Marco',
  LICITACION_MAYOR_100UTM: 'Licitación > 100 UTM',
  LICITACION_MENOR_100UTM: 'Licitación < 100 UTM',
  SOPE: 'SOPE',
  CONVENIO_MARCO_GRANDES: 'Conv. Marco Grandes',
  ESTUDIO_MERCADO: 'Estudio de Mercado',
};

export function LicitacionCard({ licitacion }: LicitacionCardProps) {
  const hasAlerts = licitacion.alertas && licitacion.alertas.length > 0;
  const urgentAlerts = licitacion.alertas?.filter(a => a.tipo === 'URGENTE') || [];

  return (
    <Link to={`/licitaciones/${licitacion.id}`}>
      <Card className={cn(
        "hover:shadow-card-hover transition-all duration-200 cursor-pointer border-l-4",
        hasAlerts && urgentAlerts.length > 0 
          ? "border-l-alert-danger" 
          : "border-l-primary"
      )}>
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">{licitacion.nombre}</h3>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                {licitacion.idMercadoPublico && (
                  <span>ID: {licitacion.idMercadoPublico}</span>
                )}
                {licitacion.it && (
                  <>
                    <span className="text-border">•</span>
                    <span>{licitacion.it}</span>
                  </>
                )}
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <StatusBadge status={licitacion.estado} />
              {hasAlerts && (
                <div className="flex items-center gap-1 text-alert-warning">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-xs font-medium">{licitacion.alertas?.length}</span>
                </div>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <Badge variant="secondary" className="font-normal">
              {tipoProcesoLabels[licitacion.tipo] || licitacion.tipo}
            </Badge>
            
            {licitacion.ejecutivoAsignado && (
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>{licitacion.ejecutivoAsignado}</span>
              </div>
            )}
            
            {licitacion.fechaCierre && (
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Cierre: {new Date(licitacion.fechaCierre).toLocaleDateString('es-CL')}</span>
              </div>
            )}
            
            {licitacion.montoEstimado && (
              <div className="flex items-center gap-1 ml-auto font-medium text-foreground">
                <FileText className="w-4 h-4" />
                <span>${licitacion.montoEstimado.toLocaleString('es-CL')}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
