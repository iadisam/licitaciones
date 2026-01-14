import { MessageSquare, Phone, Mail, FileUp, HelpCircle, Reply } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { Badge } from '@/components/ui/badge';
import type { Gestion, TipoGestion } from '@/types/licitacion';
import { cn } from '@/lib/utils';

interface GestionListProps {
  gestiones: Gestion[];
  className?: string;
}

const tipoConfig: Record<TipoGestion, { icon: typeof MessageSquare; label: string; color: string }> = {
  RESPUESTA: { icon: Reply, label: 'Respuesta', color: 'bg-emerald-100 text-emerald-700' },
  PREGUNTA: { icon: HelpCircle, label: 'Pregunta', color: 'bg-amber-100 text-amber-700' },
  LLAMADO: { icon: Phone, label: 'Llamado', color: 'bg-blue-100 text-blue-700' },
  CORREO: { icon: Mail, label: 'Correo', color: 'bg-violet-100 text-violet-700' },
  ENVIO_ANTECEDENTES: { icon: FileUp, label: 'Env. Antecedentes', color: 'bg-cyan-100 text-cyan-700' },
  ENVIO_DOCUMENTO: { icon: FileUp, label: 'Env. Documento', color: 'bg-teal-100 text-teal-700' },
};

export function GestionList({ gestiones, className }: GestionListProps) {
  if (gestiones.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <MessageSquare className="w-12 h-12 mb-3 opacity-50" />
        <p>No hay gestiones registradas</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {gestiones.map((gestion) => {
        const config = tipoConfig[gestion.tipo];
        const Icon = config.icon;

        return (
          <Card key={gestion.id} className="overflow-hidden">
            <div 
              className="w-1 h-full absolute left-0 top-0"
              style={{ backgroundColor: 'hsl(var(--status-abierto))' }}
            />
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", config.color)}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <Badge variant="secondary" className={cn("text-xs", config.color)}>
                      {config.label}
                    </Badge>
                    <StatusBadge status={gestion.estado} className="text-[10px]" />
                  </div>
                  <p className="text-sm text-foreground mb-2">
                    {gestion.detalle}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      👤 {gestion.usuario}
                    </span>
                    <span className="flex items-center gap-1">
                      📅 {new Date(gestion.fecha).toLocaleDateString('es-CL')}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
