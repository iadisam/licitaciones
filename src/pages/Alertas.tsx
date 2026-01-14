import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bell, 
  AlertTriangle, 
  Clock, 
  Info,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { useLicitaciones } from '@/hooks/useLicitaciones';

const tipoAlertaConfig = {
  URGENTE: { icon: AlertTriangle, className: 'text-red-500 bg-red-50', label: 'Urgente' },
  PENDIENTE: { icon: Clock, className: 'text-amber-500 bg-amber-50', label: 'Pendiente' },
  VENCIMIENTO: { icon: AlertTriangle, className: 'text-orange-500 bg-orange-50', label: 'Vencimiento' },
  INFO: { icon: Info, className: 'text-blue-500 bg-blue-50', label: 'Información' },
};

export default function Alertas() {
  const { licitaciones } = useLicitaciones();

  // Collect all alerts from all licitaciones
  const allAlertas = licitaciones.flatMap(lic => 
    (lic.alertas || []).map(alerta => ({
      ...alerta,
      licitacion: lic,
    }))
  );

  const alertasNoLeidas = allAlertas.filter(a => !a.leida);
  const alertasLeidas = allAlertas.filter(a => a.leida);

  return (
    <MainLayout 
      title="Centro de Alertas" 
      subtitle="Notificaciones y alertas del sistema"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-red-500">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-100">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {allAlertas.filter(a => a.tipo === 'URGENTE').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Urgentes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-amber-500">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-100">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {allAlertas.filter(a => a.tipo === 'PENDIENTE').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Pendientes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-100">
                  <Bell className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {allAlertas.filter(a => a.tipo === 'VENCIMIENTO').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Por Vencer</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-emerald-500">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-100">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{alertasLeidas.length}</p>
                  <p className="text-sm text-muted-foreground">Resueltas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Unread Alerts */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Alertas Activas
                  {alertasNoLeidas.length > 0 && (
                    <Badge className="bg-red-500">{alertasNoLeidas.length}</Badge>
                  )}
                </CardTitle>
                {alertasNoLeidas.length > 0 && (
                  <Button variant="ghost" size="sm">
                    Marcar todas como leídas
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {alertasNoLeidas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <CheckCircle2 className="w-12 h-12 mb-3 opacity-50" />
                  <p>No hay alertas pendientes</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {alertasNoLeidas.map(alerta => {
                    const config = tipoAlertaConfig[alerta.tipo];
                    const Icon = config.icon;
                    
                    return (
                      <div 
                        key={alerta.id}
                        className={`p-4 rounded-lg border ${config.className}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary" className="text-xs">
                                {config.label}
                              </Badge>
                            </div>
                            <p className="text-sm font-medium mb-1">
                              {alerta.mensaje}
                            </p>
                            <Link 
                              to={`/licitaciones/${alerta.licitacion.id}`}
                              className="text-xs text-primary hover:underline flex items-center gap-1"
                            >
                              {alerta.licitacion.nombre}
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                            {alerta.fechaLimite && (
                              <p className="text-xs text-muted-foreground mt-2">
                                Fecha límite: {new Date(alerta.fechaLimite).toLocaleDateString('es-CL')}
                              </p>
                            )}
                          </div>
                          <Button variant="ghost" size="sm">
                            <CheckCircle2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Resolved/Read Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 className="w-4 h-4" />
                Historial de Alertas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {alertasLeidas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <Clock className="w-12 h-12 mb-3 opacity-50" />
                  <p>No hay alertas en el historial</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {alertasLeidas.map(alerta => {
                    const config = tipoAlertaConfig[alerta.tipo];
                    
                    return (
                      <div 
                        key={alerta.id}
                        className="p-3 rounded-lg bg-muted/30 opacity-60"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <Badge variant="secondary" className="text-xs">
                            {config.label}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {alerta.mensaje}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
