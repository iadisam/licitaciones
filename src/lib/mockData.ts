// Datos de prueba para desarrollo (hasta que esté el backend)
import type { 
  Licitacion, 
  Gestion, 
  Contrato, 
  Presupuesto,
  TimelineEvent,
  DashboardStats
} from '@/types/licitacion';

export const mockLicitaciones: Licitacion[] = [
  {
    id: '1',
    nombre: 'Adquisición de Insumos Médicos 2024',
    it: 'IT-2024-001',
    idMercadoPublico: '1234-56-LP24',
    tipo: 'LICITACION_MAYOR_100UTM',
    estado: 'ABIERTO',
    encargadoBases: 'María González',
    evaluadores: [
      { id: '1', nombre: 'Dr. Juan Pérez', cargo: 'Director Médico' },
      { id: '2', nombre: 'Carolina Silva', cargo: 'Jefa de Adquisiciones' },
      { id: '3', nombre: 'Roberto Muñoz', cargo: 'Jefe de Finanzas' },
    ],
    fechaFirmaCeroPapel: '2024-01-15',
    fechaDerivadoFinanzas: '2024-01-18',
    ejecutivoAsignado: 'Pedro Soto',
    montoEstimado: 45000000,
    fechaCreacion: '2024-01-10',
    fechaActualizacion: '2024-01-20',
    fechaApertura: '2024-01-25',
    fechaCierre: '2024-02-15',
    descripcion: 'Licitación para adquisición de insumos médicos para CESFAM',
    alertas: [
      { id: '1', tipo: 'PENDIENTE', mensaje: 'Falta respuesta a consultas', leida: false },
    ],
  },
  {
    id: '2',
    nombre: 'Servicio de Mantención de Equipos',
    it: 'IT-2024-002',
    idMercadoPublico: '1234-57-LP24',
    tipo: 'LICITACION_MENOR_100UTM',
    estado: 'CERRADO',
    encargadoBases: 'Luis Fernández',
    evaluadores: [
      { id: '4', nombre: 'Ana Martínez', cargo: 'Jefa de Mantención' },
      { id: '5', nombre: 'Carlos Rojas', cargo: 'Ingeniero Biomédico' },
    ],
    ejecutivoAsignado: 'María López',
    montoEstimado: 8500000,
    fechaCreacion: '2024-01-05',
    fechaActualizacion: '2024-01-22',
    fechaCierre: '2024-01-20',
    descripcion: 'Mantención preventiva y correctiva de equipos médicos',
  },
  {
    id: '3',
    nombre: 'Convenio Marco Medicamentos',
    idMercadoPublico: 'CM-1234-2024',
    tipo: 'CONVENIO_MARCO',
    estado: 'EN_CONTRATO',
    encargadoBases: 'Patricia Vera',
    evaluadores: [],
    ejecutivoAsignado: 'Andrea Díaz',
    montoEstimado: 120000000,
    fechaCreacion: '2023-12-01',
    fechaActualizacion: '2024-01-10',
    fechaAdjudicacion: '2024-01-05',
    descripcion: 'Compra de medicamentos vía Convenio Marco',
  },
  {
    id: '4',
    nombre: 'Arriendo Vehículos Sanitarios',
    it: 'IT-2024-003',
    idMercadoPublico: '1234-58-LP24',
    tipo: 'LICITACION_MAYOR_100UTM',
    estado: 'ADJUDICADO',
    encargadoBases: 'Jorge Campos',
    evaluadores: [
      { id: '6', nombre: 'Felipe Araya', cargo: 'Jefe de Transporte' },
      { id: '7', nombre: 'Sandra Pino', cargo: 'Contadora' },
    ],
    ejecutivoAsignado: 'Claudio Herrera',
    montoEstimado: 78000000,
    fechaCreacion: '2023-11-15',
    fechaActualizacion: '2024-01-18',
    fechaAdjudicacion: '2024-01-15',
    descripcion: 'Arriendo de ambulancias y vehículos para traslado de pacientes',
    alertas: [
      { id: '2', tipo: 'URGENTE', mensaje: 'Contrato vence en 30 días', leida: false },
    ],
  },
  {
    id: '5',
    nombre: 'Estudio de Mercado - Equipos Rayos X',
    tipo: 'ESTUDIO_MERCADO',
    estado: 'INGRESO',
    encargadoBases: 'Daniela Núñez',
    evaluadores: [],
    montoEstimado: 250000000,
    fechaCreacion: '2024-01-20',
    fechaActualizacion: '2024-01-20',
    descripcion: 'Estudio previo para adquisición de equipos de imagenología',
  },
];

export const mockGestiones: Gestion[] = [
  {
    id: '1',
    licitacionId: '1',
    usuario: 'Pedro Soto',
    tipo: 'PREGUNTA',
    fecha: '2024-01-22',
    detalle: 'Se recibieron 3 consultas de proveedores sobre especificaciones técnicas',
    estado: 'ABIERTO',
    createdAt: '2024-01-22T10:30:00Z',
  },
  {
    id: '2',
    licitacionId: '1',
    usuario: 'María González',
    tipo: 'RESPUESTA',
    fecha: '2024-01-23',
    detalle: 'Se publicaron respuestas a consultas en portal Mercado Público',
    estado: 'ABIERTO',
    createdAt: '2024-01-23T14:00:00Z',
  },
  {
    id: '3',
    licitacionId: '2',
    usuario: 'María López',
    tipo: 'ENVIO_DOCUMENTO',
    fecha: '2024-01-20',
    detalle: 'Se envió acta de apertura a Contraloría',
    estado: 'CERRADO',
    createdAt: '2024-01-20T09:00:00Z',
  },
  {
    id: '4',
    licitacionId: '4',
    usuario: 'Claudio Herrera',
    tipo: 'CORREO',
    fecha: '2024-01-18',
    detalle: 'Se notificó adjudicación a proveedor ganador',
    estado: 'ADJUDICADO',
    createdAt: '2024-01-18T16:30:00Z',
  },
];

export const mockContratos: Contrato[] = [
  {
    id: '1',
    licitacionId: '3',
    numeroContrato: 'CONT-2024-001',
    proveedorNombre: 'Farmacias Chile S.A.',
    proveedorRut: '76.123.456-7',
    montoTotal: 120000000,
    fechaInicio: '2024-01-15',
    fechaTermino: '2024-12-31',
    estadoContrato: 'VIGENTE',
    actaInicio: 'ACTA-001-2024',
    fechaActaInicio: '2024-01-15',
  },
  {
    id: '2',
    licitacionId: '4',
    numeroContrato: 'CONT-2024-002',
    proveedorNombre: 'Transportes Médicos Ltda.',
    proveedorRut: '77.654.321-8',
    montoTotal: 78000000,
    fechaInicio: '2024-02-01',
    fechaTermino: '2025-01-31',
    estadoContrato: 'EN_TRAMITE',
  },
];

export const mockPresupuestos: Presupuesto[] = [
  {
    id: '1',
    licitacionId: '3',
    montoAsignado: 120000000,
    montoComprometido: 95000000,
    montoEjecutado: 45000000,
    facturas: [
      {
        id: '1',
        presupuestoId: '1',
        numeroFactura: 'FAC-001-2024',
        proveedor: 'Farmacias Chile S.A.',
        monto: 25000000,
        fechaEmision: '2024-01-20',
        fechaPago: '2024-01-25',
        estado: 'PAGADA',
      },
      {
        id: '2',
        presupuestoId: '1',
        numeroFactura: 'FAC-002-2024',
        proveedor: 'Farmacias Chile S.A.',
        monto: 20000000,
        fechaEmision: '2024-02-05',
        estado: 'PENDIENTE',
      },
    ],
  },
];

export const mockTimeline: TimelineEvent[] = [
  {
    id: '1',
    licitacionId: '1',
    fecha: '2024-01-10',
    titulo: 'Ingreso de Proceso',
    descripcion: 'Se ingresa proceso licitatorio al sistema',
    tipo: 'ESTADO',
    estado: 'INGRESO',
  },
  {
    id: '2',
    licitacionId: '1',
    fecha: '2024-01-15',
    titulo: 'Firma Cero Papel',
    descripcion: 'Documento firmado digitalmente',
    tipo: 'HITO',
  },
  {
    id: '3',
    licitacionId: '1',
    fecha: '2024-01-18',
    titulo: 'Derivado a Finanzas',
    descripcion: 'Proceso derivado para revisión presupuestaria',
    tipo: 'HITO',
  },
  {
    id: '4',
    licitacionId: '1',
    fecha: '2024-01-25',
    titulo: 'Apertura de Proceso',
    descripcion: 'Inicio de recepción de ofertas en Mercado Público',
    tipo: 'ESTADO',
    estado: 'ABIERTO',
  },
];

export const mockDashboardStats: DashboardStats = {
  totalLicitaciones: 5,
  enProceso: 3,
  adjudicadas: 1,
  desiertas: 0,
  montoTotalComprometido: 251500000,
  alertasPendientes: 2,
  licitacionesPorVencer: mockLicitaciones.filter(l => l.alertas?.some(a => a.tipo === 'URGENTE')),
};

// Funciones helper para simular API
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateId = () => Math.random().toString(36).substring(2, 9);
