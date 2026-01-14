import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { 
  Settings, 
  Database, 
  Bell, 
  Users, 
  Shield,
  Server
} from 'lucide-react';

export default function Configuracion() {
  return (
    <MainLayout 
      title="Configuración" 
      subtitle="Ajustes del sistema"
    >
      <div className="space-y-6 animate-fade-in max-w-4xl">
        {/* API Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Server className="w-4 h-4" />
              Configuración de API
            </CardTitle>
            <CardDescription>
              Configuración de conexión con el backend FastAPI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="api-url">URL del API</Label>
              <Input 
                id="api-url"
                placeholder="http://localhost:8000/api"
                defaultValue="http://localhost:8000/api"
              />
              <p className="text-xs text-muted-foreground">
                Dirección base del servidor FastAPI
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Modo de desarrollo</Label>
                <p className="text-xs text-muted-foreground">
                  Usar datos de prueba en lugar del API real
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Button variant="outline">Probar Conexión</Button>
          </CardContent>
        </Card>

        {/* Database Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Database className="w-4 h-4" />
              Base de Datos
            </CardTitle>
            <CardDescription>
              Información de conexión SQL Server
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="db-server">Servidor</Label>
                <Input 
                  id="db-server"
                  placeholder="localhost"
                  disabled
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="db-name">Base de datos</Label>
                <Input 
                  id="db-name"
                  placeholder="licitaciones_db"
                  disabled
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              La configuración de base de datos se gestiona en el backend FastAPI
            </p>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notificaciones
            </CardTitle>
            <CardDescription>
              Configuración de alertas y notificaciones
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Alertas de vencimiento</Label>
                <p className="text-xs text-muted-foreground">
                  Notificar cuando una licitación está por vencer
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Alertas de consultas</Label>
                <p className="text-xs text-muted-foreground">
                  Notificar cuando hay consultas pendientes
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Resumen diario</Label>
                <p className="text-xs text-muted-foreground">
                  Enviar resumen diario de actividades
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Users (Coming Soon) */}
        <Card className="opacity-60">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="w-4 h-4" />
              Gestión de Usuarios
              <span className="text-xs bg-muted px-2 py-0.5 rounded">Próximamente</span>
            </CardTitle>
            <CardDescription>
              Administración de usuarios y permisos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Esta funcionalidad estará disponible en una próxima versión.
            </p>
          </CardContent>
        </Card>

        {/* Security (Coming Soon) */}
        <Card className="opacity-60">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Seguridad
              <span className="text-xs bg-muted px-2 py-0.5 rounded">Próximamente</span>
            </CardTitle>
            <CardDescription>
              Configuración de seguridad y auditoría
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Esta funcionalidad estará disponible en una próxima versión.
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
