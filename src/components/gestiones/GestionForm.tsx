import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
import type { TipoGestion, EstadoLicitacion } from '@/types/licitacion';

const formSchema = z.object({
  usuario: z.string().min(2, 'Ingrese el nombre del usuario'),
  tipo: z.string().min(1, 'Seleccione un tipo de gestión'),
  fecha: z.string().min(1, 'Seleccione una fecha'),
  detalle: z.string().min(5, 'Ingrese más detalles'),
  estado: z.string().min(1, 'Seleccione el estado'),
});

type FormData = z.infer<typeof formSchema>;

interface GestionFormProps {
  licitacionId: string;
  onSubmit: (data: FormData & { licitacionId: string }) => void;
  currentEstado: EstadoLicitacion;
  isLoading?: boolean;
}

const tipoGestionOptions: { value: TipoGestion; label: string }[] = [
  { value: 'RESPUESTA', label: 'Respuesta' },
  { value: 'PREGUNTA', label: 'Pregunta' },
  { value: 'LLAMADO', label: 'Llamado' },
  { value: 'CORREO', label: 'Correo' },
  { value: 'ENVIO_ANTECEDENTES', label: 'Envío de Antecedentes' },
  { value: 'ENVIO_DOCUMENTO', label: 'Envío de Documento' },
];

const estadoOptions: { value: EstadoLicitacion; label: string }[] = [
  { value: 'INGRESO', label: 'Ingreso' },
  { value: 'ABIERTO', label: 'Abierto' },
  { value: 'CERRADO', label: 'Cerrado' },
  { value: 'ADJUDICADO', label: 'Adjudicado' },
  { value: 'DERIVADO', label: 'Derivado' },
  { value: 'DESIERTO', label: 'Desierto' },
  { value: 'EN_CONTRATO', label: 'En Contrato' },
];

export function GestionForm({ licitacionId, onSubmit, currentEstado, isLoading }: GestionFormProps) {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      usuario: '',
      tipo: '',
      fecha: new Date().toISOString().split('T')[0],
      detalle: '',
      estado: currentEstado,
    },
  });

  const handleSubmit = (data: FormData) => {
    onSubmit({ ...data, licitacionId });
    form.reset({
      usuario: '',
      tipo: '',
      fecha: new Date().toISOString().split('T')[0],
      detalle: '',
      estado: currentEstado,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="usuario"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Usuario</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre del usuario" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tipo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tipo de Gestión</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {tipoGestionOptions.map(opt => (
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
            name="fecha"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fecha</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="estado"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estado</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {estadoOptions.map(opt => (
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
        </div>

        <FormField
          control={form.control}
          name="detalle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Detalle de la Actividad</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Describa la gestión realizada..."
                  className="resize-none"
                  rows={3}
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Registrando...' : 'Registrar Gestión'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
