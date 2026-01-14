import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { GestionForm } from '@/components/gestiones/GestionForm';
import { GestionList } from '@/components/gestiones/GestionList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLicitaciones, useGestiones } from '@/hooks/useLicitaciones';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { ClipboardList } from 'lucide-react';

export default function Seguimiento() {
  const { licitaciones, loading: loadingLicitaciones } = useLicitaciones();
  const [selectedLicitacionId, setSelectedLicitacionId] = useState<string>('');
  const { gestiones, loading: loadingGestiones, createGestion } = useGestiones(selectedLicitacionId);
  const { toast } = useToast();

  const selectedLicitacion = licitaciones.find(l => l.id === selectedLicitacionId);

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

  // Get all gestiones if no licitacion selected, ordered by date
  const allGestiones = selectedLicitacionId 
    ? gestiones 
    : gestiones.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());

  return (
    <MainLayout 
      title="Seguimiento" 
      subtitle="Registro y control de gestiones de licitaciones"
    >
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <ClipboardList className="w-4 h-4" />
                  Nueva Gestión
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Licitacion Selector */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Proceso Licitatorio</label>
                  {loadingLicitaciones ? (
                    <Skeleton className="h-10" />
                  ) : (
                    <Select 
                      value={selectedLicitacionId} 
                      onValueChange={setSelectedLicitacionId}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un proceso..." />
                      </SelectTrigger>
                      <SelectContent>
                        {licitaciones.map(lic => (
                          <SelectItem key={lic.id} value={lic.id}>
                            {lic.nombre}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {selectedLicitacion && (
                  <GestionForm
                    licitacionId={selectedLicitacion.id}
                    onSubmit={handleCreateGestion}
                    currentEstado={selectedLicitacion.estado}
                  />
                )}

                {!selectedLicitacionId && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Seleccione un proceso para registrar gestiones
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Gestiones List Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Historial de Gestiones
                  {selectedLicitacion && (
                    <span className="font-normal text-muted-foreground ml-2">
                      - {selectedLicitacion.nombre}
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loadingGestiones ? (
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Skeleton key={i} className="h-24" />
                    ))}
                  </div>
                ) : (
                  <GestionList gestiones={allGestiones} />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
