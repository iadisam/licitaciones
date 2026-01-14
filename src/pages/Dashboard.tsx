import { FileText, CheckCircle2, AlertTriangle, DollarSign, Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { LicitacionCard } from '@/components/licitaciones/LicitacionCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLicitaciones, useDashboardStats } from '@/hooks/useLicitaciones';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const { licitaciones, loading: loadingLicitaciones } = useLicitaciones();
  const { stats, loading: loadingStats } = useDashboardStats();

  const recentLicitaciones = licitaciones.slice(0, 4);
  const licitacionesConAlertas = licitaciones.filter(l => l.alertas && l.alertas.length > 0);

  return (
    <MainLayout 
      title="Dashboard" 
      subtitle="Panel de control del sistema de licitaciones"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {loadingStats ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))
          ) : (
            <>
              <StatCard
                title="Total Licitaciones"
                value={stats.totalLicitaciones}
                icon={<FileText className="w-6 h-6" />}
                variant="primary"
                trend={{ value: 12, label: 'vs mes anterior' }}
              />
              <StatCard
                title="En Proceso"
                value={stats.enProceso}
                icon={<Clock className="w-6 h-6" />}
                variant="warning"
              />
              <StatCard
                title="Adjudicadas"
                value={stats.adjudicadas}
                icon={<CheckCircle2 className="w-6 h-6" />}
                variant="success"
              />
              <StatCard
                title="Alertas Pendientes"
                value={stats.alertasPendientes}
                icon={<AlertTriangle className="w-6 h-6" />}
                variant="danger"
              />
            </>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Licitaciones */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Licitaciones Recientes</h2>
              <Link to="/licitaciones">
                <Button variant="outline" size="sm">Ver todas</Button>
              </Link>
            </div>
            
            {loadingLicitaciones ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-28 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {recentLicitaciones.map(lic => (
                  <LicitacionCard key={lic.id} licitacion={lic} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar Content */}
          <div className="space-y-6">
            {/* Quick Stats Card */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  Monto Comprometido
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loadingStats ? (
                  <Skeleton className="h-8 w-32" />
                ) : (
                  <>
                    <p className="text-2xl font-bold">
                      ${stats.montoTotalComprometido.toLocaleString('es-CL')}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Total en licitaciones activas
                    </p>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Alerts Card */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-alert-warning" />
                  Alertas Activas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {licitacionesConAlertas.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Sin alertas pendientes</p>
                ) : (
                  licitacionesConAlertas.map(lic => (
                    <Link 
                      key={lic.id} 
                      to={`/licitaciones/${lic.id}`}
                      className="block p-3 rounded-lg bg-alert-warning/10 hover:bg-alert-warning/20 transition-colors"
                    >
                      <p className="text-sm font-medium truncate">{lic.nombre}</p>
                      {lic.alertas?.map(alerta => (
                        <p key={alerta.id} className="text-xs text-muted-foreground mt-1">
                          {alerta.mensaje}
                        </p>
                      ))}
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Acciones Rápidas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/licitaciones/nueva" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Nueva Licitación
                  </Button>
                </Link>
                <Link to="/seguimiento" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <Clock className="w-4 h-4 mr-2" />
                    Registrar Gestión
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
