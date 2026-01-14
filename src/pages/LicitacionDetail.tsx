import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, FileText, Building2, Users, Edit, MoreHorizontal } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { StatusBadge } from '@/components/ui/status-badge';
import { StatusTimeline, TimelineView } from '@/components/timeline/TimelineView';
import { GestionForm } from '@/components/gestiones/GestionForm';
import { GestionList } from '@/components/gestiones/GestionList';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLicitaciones, useGestiones, useTimeline } from '@/hooks/useLicitaciones';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const tipoProcesoLabels: Record<string, string> = {
  CONVENIO_MARCO: 'Convenio Marco',
  LICITACION_MAYOR_100UTM: 'Licitación Mayor a 100 UTM',
  LICITACION_MENOR_100UTM: 'Licitación Menor a 100 UTM',
  SOPE: 'SOPE',
  CONVENIO_MARCO_GRANDES: 'Convenio Marco Grandes Compras',
  ESTUDIO_MERCADO: 'Estudio de Mercado',
};

export default function LicitacionDetail() {
  const { id } = useParams<{ id: string }>();
  const { licitaciones, loading } = useLicitaciones();
  const { gestiones, createGestion } = useGestiones(id);
  const { events: timelineEvents } = useTimeline(id || '');
  const { toast } = useToast();

  const licitacion = licitaciones.find(l => l.id === id);

  const handleCreateGestion = async (data: any) => {
    try {
      await createGestion(data);
      toast({
        title: 'Gestión registrada',
        description: 'La actividad ha sido guardada correctamente.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'No se pudo registrar la gestión.',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <MainLayout title="Cargando..." subtitle="">
        <Skeleton className="h-96 rounded-lg" />
      </MainLayout>
    );
  }

  if (!licitacion) {
    return (
      <MainLayout title="No encontrado" subtitle="">
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-muted-foreground mb-4">La licitación no fue encontrada</p>
          <Link to="/licitaciones">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a licitaciones
            </Button>
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout 
      title={licitacion.nombre} 
      subtitle={`${tipoProcesoLabels[licitacion.tipo] || licitacion.tipo}`}
    >
      <div className="space-y-6 animate-fade-in">
        {/* Back Button and Actions */}
        <div className="flex items-center justify-between">
          <Link to="/licitaciones">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Editar
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Cambiar Estado</DropdownMenuItem>
                <DropdownMenuItem>Ver Contrato</DropdownMenuItem>
                <DropdownMenuItem>Ver Presupuesto</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  Declarar Desierta
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Status Timeline */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Estado del Proceso</CardTitle>
          </CardHeader>
          <CardContent>
            <StatusTimeline currentStatus={licitacion.estado} />
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="info" className="w-full">
              <TabsList>
                <TabsTrigger value="info">Información</TabsTrigger>
                <TabsTrigger value="gestiones">Gestiones ({gestiones.length})</TabsTrigger>
                <TabsTrigger value="timeline">Línea de Tiempo</TabsTrigger>
              </TabsList>

              <TabsContent value="info" className="mt-4 space-y-6">
                {/* General Info Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Información General</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">ID Mercado Público</p>
                      <p className="font-medium">{licitacion.idMercadoPublico || 'Sin asignar'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">IT</p>
                      <p className="font-medium">{licitacion.it || 'Sin asignar'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Monto Estimado</p>
                      <p className="font-medium">
                        {licitacion.montoEstimado 
                          ? `$${licitacion.montoEstimado.toLocaleString('es-CL')}`
                          : 'No definido'}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Estado Actual</p>
                      <StatusBadge status={licitacion.estado} />
                    </div>
                  </CardContent>
                </Card>

                {/* Dates Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Fechas del Proceso
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Firma CeroPapel</p>
                      <p className="font-medium">
                        {licitacion.fechaFirmaCeroPapel 
                          ? new Date(licitacion.fechaFirmaCeroPapel).toLocaleDateString('es-CL')
                          : '-'}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Derivado Finanzas</p>
                      <p className="font-medium">
                        {licitacion.fechaDerivadoFinanzas 
                          ? new Date(licitacion.fechaDerivadoFinanzas).toLocaleDateString('es-CL')
                          : '-'}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Apertura</p>
                      <p className="font-medium">
                        {licitacion.fechaApertura 
                          ? new Date(licitacion.fechaApertura).toLocaleDateString('es-CL')
                          : '-'}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Cierre</p>
                      <p className="font-medium">
                        {licitacion.fechaCierre 
                          ? new Date(licitacion.fechaCierre).toLocaleDateString('es-CL')
                          : '-'}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Evaluators Card */}
                {licitacion.evaluadores && licitacion.evaluadores.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Comisión Evaluadora
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {licitacion.encargadoBases && (
                          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                              <User className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <div>
                              <p className="font-medium">{licitacion.encargadoBases}</p>
                              <p className="text-xs text-muted-foreground">Encargado de Bases</p>
                            </div>
                          </div>
                        )}
                        {licitacion.evaluadores.map((evaluador, index) => (
                          <div key={evaluador.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                              <span className="text-sm font-medium">{index + 1}</span>
                            </div>
                            <div>
                              <p className="font-medium">{evaluador.nombre}</p>
                              {evaluador.cargo && (
                                <p className="text-xs text-muted-foreground">{evaluador.cargo}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="gestiones" className="mt-4 space-y-6">
                {/* Gestion Form */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Nueva Gestión</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <GestionForm
                      licitacionId={licitacion.id}
                      onSubmit={handleCreateGestion}
                      currentEstado={licitacion.estado}
                    />
                  </CardContent>
                </Card>

                {/* Gestiones List */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Historial de Gestiones</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <GestionList gestiones={gestiones} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Línea de Tiempo</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <TimelineView events={timelineEvents} />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Assigned Executive */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Ejecutivo Asignado
                </CardTitle>
              </CardHeader>
              <CardContent>
                {licitacion.ejecutivoAsignado ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <User className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{licitacion.ejecutivoAsignado}</p>
                      <p className="text-xs text-muted-foreground">Responsable del proceso</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Sin ejecutivo asignado</p>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Ver Bases Técnicas
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Building2 className="w-4 h-4 mr-2" />
                  Ver en Mercado Público
                </Button>
              </CardContent>
            </Card>

            {/* Description */}
            {licitacion.descripcion && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Descripción</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{licitacion.descripcion}</p>
                </CardContent>
              </Card>
            )}

            {/* Alerts */}
            {licitacion.alertas && licitacion.alertas.length > 0 && (
              <Card className="border-alert-warning">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base text-alert-warning">Alertas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {licitacion.alertas.map(alerta => (
                    <div 
                      key={alerta.id}
                      className="p-3 rounded-lg bg-alert-warning/10 text-sm"
                    >
                      <Badge 
                        variant="secondary" 
                        className="mb-2 bg-alert-warning/20 text-alert-warning"
                      >
                        {alerta.tipo}
                      </Badge>
                      <p className="text-foreground">{alerta.mensaje}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
