import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { TipoProceso, Evaluador } from '@/types/licitacion';

const formSchema = z.object({
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres').max(200),
  it: z.string().optional(),
  idMercadoPublico: z.string().optional(),
  tipo: z.string().min(1, 'Seleccione un tipo de proceso'),
  encargadoBases: z.string().optional(),
  ejecutivoAsignado: z.string().optional(),
  montoEstimado: z.number().optional(),
  fechaFirmaCeroPapel: z.string().optional(),
  fechaDerivadoFinanzas: z.string().optional(),
  fechaApertura: z.string().optional(),
  fechaCierre: z.string().optional(),
  descripcion: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface LicitacionFormProps {
  onSubmit: (data: FormData & { evaluadores: Evaluador[] }) => void;
  onCancel: () => void;
  initialData?: Partial<FormData & { evaluadores: Evaluador[] }>;
  isLoading?: boolean;
}

const tiposProcesoOptions: { value: TipoProceso; label: string }[] = [
  { value: 'CONVENIO_MARCO', label: 'Convenio Marco' },
  { value: 'LICITACION_MAYOR_100UTM', label: 'Licitación Mayor a 100 UTM' },
  { value: 'LICITACION_MENOR_100UTM', label: 'Licitación Menor a 100 UTM' },
  { value: 'SOPE', label: 'SOPE' },
  { value: 'CONVENIO_MARCO_GRANDES', label: 'Convenio Marco Grandes Compras' },
  { value: 'ESTUDIO_MERCADO', label: 'Estudio de Mercado' },
];

export function LicitacionForm({ onSubmit, onCancel, initialData, isLoading }: LicitacionFormProps) {
  const [evaluadores, setEvaluadores] = useState<Evaluador[]>(initialData?.evaluadores || []);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nombre: initialData?.nombre || '',
      it: initialData?.it || '',
      idMercadoPublico: initialData?.idMercadoPublico || '',
      tipo: initialData?.tipo || '',
      encargadoBases: initialData?.encargadoBases || '',
      ejecutivoAsignado: initialData?.ejecutivoAsignado || '',
      montoEstimado: initialData?.montoEstimado,
      fechaFirmaCeroPapel: initialData?.fechaFirmaCeroPapel || '',
      fechaDerivadoFinanzas: initialData?.fechaDerivadoFinanzas || '',
      fechaApertura: initialData?.fechaApertura || '',
      fechaCierre: initialData?.fechaCierre || '',
      descripcion: initialData?.descripcion || '',
    },
  });

  const addEvaluador = () => {
    setEvaluadores([...evaluadores, { id: crypto.randomUUID(), nombre: '', cargo: '' }]);
  };

  const removeEvaluador = (id: string) => {
    setEvaluadores(evaluadores.filter(e => e.id !== id));
  };

  const updateEvaluador = (id: string, field: keyof Evaluador, value: string) => {
    setEvaluadores(evaluadores.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const handleSubmit = (data: FormData) => {
    onSubmit({ ...data, evaluadores: evaluadores.filter(e => e.nombre.trim() !== '') });
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="flex flex-row items-center justify-between border-b">
        <CardTitle>Nuevo Proceso Licitatorio</CardTitle>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </CardHeader>
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            {/* Información Principal */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Información Principal
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="nombre"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Nombre del Proceso *</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej: Adquisición de Insumos Médicos 2024" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="it"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>IT</FormLabel>
                      <FormControl>
                        <Input placeholder="IT-2024-001" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="idMercadoPublico"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ID Mercado Público</FormLabel>
                      <FormControl>
                        <Input placeholder="1234-56-LP24" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="tipo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Proceso *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccione tipo..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {tiposProcesoOptions.map(opt => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="montoEstimado"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Monto Estimado ($)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="0" 
                          {...field}
                          onChange={e => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="descripcion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descripción</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Descripción breve del proceso licitatorio..."
                        className="resize-none"
                        rows={3}
                        {...field} 
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            {/* Comisión Evaluadora */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Comisión Evaluadora
                </h3>
                <Button type="button" variant="outline" size="sm" onClick={addEvaluador}>
                  <Plus className="w-4 h-4 mr-1" /> Agregar Evaluador
                </Button>
              </div>
              
              <FormField
                control={form.control}
                name="encargadoBases"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Encargado de Elaboración de Bases</FormLabel>
                    <FormControl>
                      <Input placeholder="Nombre del encargado" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              {evaluadores.length > 0 && (
                <div className="space-y-3">
                  {evaluadores.map((evaluador, index) => (
                    <div key={evaluador.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium text-muted-foreground w-6">
                        {index + 1}.
                      </span>
                      <Input
                        placeholder="Nombre del evaluador"
                        value={evaluador.nombre}
                        onChange={(e) => updateEvaluador(evaluador.id, 'nombre', e.target.value)}
                        className="flex-1"
                      />
                      <Input
                        placeholder="Cargo"
                        value={evaluador.cargo || ''}
                        onChange={(e) => updateEvaluador(evaluador.id, 'cargo', e.target.value)}
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeEvaluador(evaluador.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Fechas y Documentación */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Fechas y Documentación
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <FormField
                  control={form.control}
                  name="fechaFirmaCeroPapel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Firma CeroPapel</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fechaDerivadoFinanzas"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Derivado a Finanzas</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fechaApertura"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha Apertura</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fechaCierre"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha Cierre</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="ejecutivoAsignado"
                render={({ field }) => (
                  <FormItem className="max-w-sm">
                    <FormLabel>Ejecutivo Asignado</FormLabel>
                    <FormControl>
                      <Input placeholder="Nombre del ejecutivo" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isLoading} className="btn-primary-gradient">
                {isLoading ? 'Guardando...' : 'Guardar Licitación'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
