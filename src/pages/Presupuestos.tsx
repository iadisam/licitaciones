import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  DollarSign, 
  FileText,
  TrendingUp,
  TrendingDown,
  Receipt,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { mockPresupuestos } from '@/lib/mockData';
import { useLicitaciones } from '@/hooks/useLicitaciones';

const estadoFacturaConfig: Record<string, { label: string; icon: typeof CheckCircle2; className: string }> = {
  PAGADA: { label: 'Pagada', icon: CheckCircle2, className: 'text-emerald-600' },
  PENDIENTE: { label: 'Pendiente', icon: Clock, className: 'text-amber-600' },
  RECHAZADA: { label: 'Rechazada', icon: AlertCircle, className: 'text-red-600' },
};

export default function Presupuestos() {
  const { licitaciones } = useLicitaciones();

  const getPresupuestosWithLicitacion = () => {
    return mockPresupuestos.map(presupuesto => {
      const licitacion = licitaciones.find(l => l.id === presupuesto.licitacionId);
      return { ...presupuesto, licitacion };
    });
  };

  const presupuestos = getPresupuestosWithLicitacion();

  // Calculate totals
  const totalAsignado = presupuestos.reduce((acc, p) => acc + p.montoAsignado, 0);
  const totalComprometido = presupuestos.reduce((acc, p) => acc + p.montoComprometido, 0);
  const totalEjecutado = presupuestos.reduce((acc, p) => acc + p.montoEjecutado, 0);
  const porcentajeEjecucion = totalAsignado > 0 ? (totalEjecutado / totalAsignado) * 100 : 0;

  return (
    <MainLayout 
      title="Control Presupuestario" 
      subtitle="Gestión de presupuestos y facturas"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Presupuesto Asignado</p>
                  <p className="text-2xl font-bold">${totalAsignado.toLocaleString('es-CL')}</p>
                </div>
                <div className="p-3 rounded-xl bg-primary/10">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-amber-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Comprometido</p>
                  <p className="text-2xl font-bold">${totalComprometido.toLocaleString('es-CL')}</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-100">
                  <TrendingUp className="w-6 h-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-emerald-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ejecutado</p>
                  <p className="text-2xl font-bold">${totalEjecutado.toLocaleString('es-CL')}</p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-100">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-slate-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Disponible</p>
                  <p className="text-2xl font-bold">
                    ${(totalAsignado - totalComprometido).toLocaleString('es-CL')}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-100">
                  <TrendingDown className="w-6 h-6 text-slate-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Execution Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Ejecución Presupuestaria General</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progreso de ejecución</span>
                <span className="font-medium">{porcentajeEjecucion.toFixed(1)}%</span>
              </div>
              <Progress value={porcentajeEjecucion} className="h-3" />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>$0</span>
                <span>${totalAsignado.toLocaleString('es-CL')}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Presupuestos por Licitación */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {presupuestos.map(presupuesto => {
            const porcentajeLocal = presupuesto.montoAsignado > 0 
              ? (presupuesto.montoEjecutado / presupuesto.montoAsignado) * 100 
              : 0;

            return (
              <Card key={presupuesto.id}>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    {presupuesto.licitacion?.nombre || 'Licitación'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Ejecución</span>
                      <span className="font-medium">{porcentajeLocal.toFixed(1)}%</span>
                    </div>
                    <Progress value={porcentajeLocal} className="h-2" />
                  </div>

                  {/* Amounts */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-xs text-muted-foreground">Asignado</p>
                      <p className="text-sm font-semibold">
                        ${presupuesto.montoAsignado.toLocaleString('es-CL')}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-amber-50">
                      <p className="text-xs text-muted-foreground">Comprometido</p>
                      <p className="text-sm font-semibold text-amber-700">
                        ${presupuesto.montoComprometido.toLocaleString('es-CL')}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-emerald-50">
                      <p className="text-xs text-muted-foreground">Ejecutado</p>
                      <p className="text-sm font-semibold text-emerald-700">
                        ${presupuesto.montoEjecutado.toLocaleString('es-CL')}
                      </p>
                    </div>
                  </div>

                  {/* Facturas */}
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <Receipt className="w-4 h-4" />
                        Facturas
                      </h4>
                      <Button variant="outline" size="sm">
                        Nueva Factura
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      {presupuesto.facturas.map(factura => {
                        const estadoConfig = estadoFacturaConfig[factura.estado];
                        const Icon = estadoConfig.icon;
                        
                        return (
                          <div 
                            key={factura.id}
                            className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                          >
                            <div className="flex items-center gap-3">
                              <Icon className={`w-4 h-4 ${estadoConfig.className}`} />
                              <div>
                                <p className="text-sm font-medium">{factura.numeroFactura}</p>
                                <p className="text-xs text-muted-foreground">{factura.proveedor}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                ${factura.monto.toLocaleString('es-CL')}
                              </p>
                              <Badge 
                                variant="secondary" 
                                className={`text-[10px] ${
                                  factura.estado === 'PAGADA' 
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : factura.estado === 'PENDIENTE'
                                    ? 'bg-amber-100 text-amber-700'
                                    : 'bg-red-100 text-red-700'
                                }`}
                              >
                                {estadoConfig.label}
                              </Badge>
                            </div>
                          </div>
                        );
                      })}

                      {presupuesto.facturas.length === 0 && (
                        <p className="text-sm text-muted-foreground text-center py-4">
                          No hay facturas registradas
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}
