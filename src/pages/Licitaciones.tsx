import { useState } from 'react';
import { Plus, Search, Filter, LayoutGrid, List } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { LicitacionCard } from '@/components/licitaciones/LicitacionCard';
import { LicitacionForm } from '@/components/licitaciones/LicitacionForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLicitaciones } from '@/hooks/useLicitaciones';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { EstadoLicitacion, TipoProceso } from '@/types/licitacion';
import { useToast } from '@/hooks/use-toast';

export default function Licitaciones() {
  const { licitaciones, loading, createLicitacion } = useLicitaciones();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState<string>('all');
  const [filterTipo, setFilterTipo] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredLicitaciones = licitaciones.filter(lic => {
    const matchesSearch = 
      lic.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lic.idMercadoPublico?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lic.it?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesEstado = filterEstado === 'all' || lic.estado === filterEstado;
    const matchesTipo = filterTipo === 'all' || lic.tipo === filterTipo;

    return matchesSearch && matchesEstado && matchesTipo;
  });

  const handleCreateLicitacion = async (data: any) => {
    setIsSubmitting(true);
    try {
      await createLicitacion({
        ...data,
        estado: 'INGRESO' as EstadoLicitacion,
      });
      setShowForm(false);
      toast({
        title: 'Licitación creada',
        description: 'El proceso licitatorio ha sido registrado exitosamente.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'No se pudo crear la licitación.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showForm) {
    return (
      <MainLayout title="Nueva Licitación" subtitle="Registro de nuevo proceso licitatorio">
        <LicitacionForm
          onSubmit={handleCreateLicitacion}
          onCancel={() => setShowForm(false)}
          isLoading={isSubmitting}
        />
      </MainLayout>
    );
  }

  return (
    <MainLayout 
      title="Licitaciones" 
      subtitle="Gestión de procesos licitatorios"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-1 gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar por nombre, ID o IT..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Filters */}
            <Select value={filterEstado} onValueChange={setFilterEstado}>
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="INGRESO">Ingreso</SelectItem>
                <SelectItem value="ABIERTO">Abierto</SelectItem>
                <SelectItem value="CERRADO">Cerrado</SelectItem>
                <SelectItem value="ADJUDICADO">Adjudicado</SelectItem>
                <SelectItem value="EN_CONTRATO">En Contrato</SelectItem>
                <SelectItem value="DESIERTO">Desierto</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterTipo} onValueChange={setFilterTipo}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                <SelectItem value="CONVENIO_MARCO">Convenio Marco</SelectItem>
                <SelectItem value="LICITACION_MAYOR_100UTM">Mayor a 100 UTM</SelectItem>
                <SelectItem value="LICITACION_MENOR_100UTM">Menor a 100 UTM</SelectItem>
                <SelectItem value="SOPE">SOPE</SelectItem>
                <SelectItem value="ESTUDIO_MERCADO">Estudio Mercado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            {/* View Toggle */}
            <div className="flex items-center border rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  "p-1.5 rounded",
                  viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                )}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  "p-1.5 rounded",
                  viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                )}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            <Button onClick={() => setShowForm(true)} className="btn-primary-gradient">
              <Plus className="w-4 h-4 mr-2" />
              Nueva Licitación
            </Button>
          </div>
        </div>

        {/* Results count */}
        <div className="text-sm text-muted-foreground">
          {filteredLicitaciones.length} licitación{filteredLicitaciones.length !== 1 ? 'es' : ''} encontrada{filteredLicitaciones.length !== 1 ? 's' : ''}
        </div>

        {/* Licitaciones List/Grid */}
        {loading ? (
          <div className={cn(
            "gap-4",
            viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
              : "space-y-3"
          )}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-lg" />
            ))}
          </div>
        ) : filteredLicitaciones.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Filter className="w-12 h-12 mb-4 opacity-50" />
            <p className="text-lg font-medium">No se encontraron licitaciones</p>
            <p className="text-sm mt-1">Prueba ajustando los filtros de búsqueda</p>
          </div>
        ) : (
          <div className={cn(
            "gap-4",
            viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
              : "space-y-3"
          )}>
            {filteredLicitaciones.map(lic => (
              <LicitacionCard key={lic.id} licitacion={lic} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
