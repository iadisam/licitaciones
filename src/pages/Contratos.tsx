import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileSignature, 
  Calendar, 
  Building2, 
  DollarSign,
  AlertTriangle,
  Clock,
  FileCheck
} from 'lucide-react';
import { mockContratos } from '@/lib/mockData';
import { useLicitaciones } from '@/hooks/useLicitaciones';

const estadoContratoConfig: Record<string, { label: string; className: string }> = {
  VIGENTE: { label: 'Vigente', className: 'bg-emerald-100 text-emerald-700' },
  TERMINADO: { label: 'Terminado', className: 'bg-slate-100 text-slate-700' },
  RESCINDIDO: { label: 'Rescindido', className: 'bg-red-100 text-red-700' },
  EN_TRAMITE: { label: 'En Trámite', className: 'bg-amber-100 text-amber-700' },
};

export default function Contratos() {
  const { licitaciones } = useLicitaciones();

  const getContratosWithLicitacion = () => {
    return mockContratos.map(contrato => {
      const licitacion = licitaciones.find(l => l.id === contrato.licitacionId);
      return { ...contrato, licitacion };
    });
  };

  const contratos = getContratosWithLicitacion();

  return (
    <MainLayout 
      title="Control Contractual" 
      subtitle="Gestión de contratos y documentación"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-100">
                  <FileCheck className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {contratos.filter(c => c.estadoContrato === 'VIGENTE').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Contratos Vigentes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-100">
                  <Clock className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {contratos.filter(c => c.estadoContrato === 'EN_TRAMITE').length}
                  </p>
                  <p className="text-sm text-muted-foreground">En Trámite</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-alert-warning/20">
                  <AlertTriangle className="w-5 h-5 text-alert-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-sm text-muted-foreground">Multas Activas</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    ${contratos.reduce((acc, c) => acc + c.montoTotal, 0).toLocaleString('es-CL')}
                  </p>
                  <p className="text-sm text-muted-foreground">Monto Total</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contracts List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSignature className="w-5 h-5" />
              Contratos Registrados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {contratos.map(contrato => {
                const estadoConfig = estadoContratoConfig[contrato.estadoContrato];
                
                return (
                  <div 
                    key={contrato.id}
                    className="p-4 rounded-lg border border-border hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold truncate">
                            {contrato.licitacion?.nombre || 'Licitación no encontrada'}
                          </h3>
                          <Badge className={estadoConfig.className}>
                            {estadoConfig.label}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Contrato: {contrato.numeroContrato}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Ver Detalle
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Proveedor</p>
                          <p className="text-sm font-medium">{contrato.proveedorNombre}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Monto</p>
                          <p className="text-sm font-medium">
                            ${contrato.montoTotal.toLocaleString('es-CL')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Inicio</p>
                          <p className="text-sm font-medium">
                            {new Date(contrato.fechaInicio).toLocaleDateString('es-CL')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Término</p>
                          <p className="text-sm font-medium">
                            {new Date(contrato.fechaTermino).toLocaleDateString('es-CL')}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Acta de Inicio */}
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Acta de Inicio</p>
                          <p className="text-xs text-muted-foreground">
                            {contrato.actaInicio 
                              ? `${contrato.actaInicio} - ${new Date(contrato.fechaActaInicio!).toLocaleDateString('es-CL')}`
                              : 'No registrada'}
                          </p>
                        </div>
                        {!contrato.actaInicio && (
                          <Button variant="outline" size="sm">
                            Registrar Acta
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {contratos.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                  <FileSignature className="w-12 h-12 mb-4 opacity-50" />
                  <p className="text-lg font-medium">No hay contratos registrados</p>
                  <p className="text-sm mt-1">Los contratos aparecerán aquí cuando se adjudiquen licitaciones</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
