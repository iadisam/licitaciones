// Tipos para el sistema de licitaciones

export type EstadoLicitacion = 
  | 'INGRESO' 
  | 'ABIERTO' 
  | 'CERRADO' 
  | 'ADJUDICADO' 
  | 'DERIVADO' 
  | 'DESIERTO'
  | 'EN_CONTRATO';

export type TipoProceso = 
  | 'CONVENIO_MARCO' 
  | 'LICITACION_MAYOR_100UTM' 
  | 'LICITACION_MENOR_100UTM' 
  | 'SOPE' 
  | 'CONVENIO_MARCO_GRANDES' 
  | 'ESTUDIO_MERCADO';

export type TipoGestion = 
  | 'RESPUESTA' 
  | 'PREGUNTA' 
  | 'LLAMADO' 
  | 'CORREO' 
  | 'ENVIO_ANTECEDENTES' 
  | 'ENVIO_DOCUMENTO';

export interface Evaluador {
  id: string;
  nombre: string;
  cargo?: string;
}

export interface Licitacion {
  id: string;
  nombre: string;
  it?: string;
  idMercadoPublico?: string;
  tipo: TipoProceso;
  estado: EstadoLicitacion;
  encargadoBases?: string;
  evaluadores: Evaluador[];
  fechaFirmaCeroPapel?: string;
  fechaDerivadoFinanzas?: string;
  ejecutivoAsignado?: string;
  archivoBasesNombre?: string;
  montoEstimado?: number;
  fechaCreacion: string;
  fechaActualizacion: string;
  fechaApertura?: string;
  fechaCierre?: string;
  fechaAdjudicacion?: string;
  descripcion?: string;
  alertas?: Alerta[];
}

export interface Gestion {
  id: string;
  licitacionId: string;
  usuario: string;
  tipo: TipoGestion;
  fecha: string;
  detalle: string;
  estado: EstadoLicitacion;
  createdAt: string;
}

export interface Contrato {
  id: string;
  licitacionId: string;
  numeroContrato: string;
  proveedorNombre: string;
  proveedorRut: string;
  montoTotal: number;
  fechaInicio: string;
  fechaTermino: string;
  estadoContrato: 'VIGENTE' | 'TERMINADO' | 'RESCINDIDO' | 'EN_TRAMITE';
  actaInicio?: string;
  fechaActaInicio?: string;
  multas?: Multa[];
  garantias?: Garantia[];
}

export interface Multa {
  id: string;
  contratoId: string;
  monto: number;
  motivo: string;
  fecha: string;
  estado: 'APLICADA' | 'EN_PROCESO' | 'PAGADA' | 'APELADA';
}

export interface Garantia {
  id: string;
  contratoId: string;
  tipo: 'SERIEDAD' | 'FIEL_CUMPLIMIENTO' | 'ANTICIPO';
  monto: number;
  fechaVencimiento: string;
  banco?: string;
  numeroDocumento?: string;
}

export interface Presupuesto {
  id: string;
  licitacionId: string;
  montoAsignado: number;
  montoComprometido: number;
  montoEjecutado: number;
  facturas: Factura[];
}

export interface Factura {
  id: string;
  presupuestoId: string;
  numeroFactura: string;
  proveedor: string;
  monto: number;
  fechaEmision: string;
  fechaPago?: string;
  estado: 'PENDIENTE' | 'PAGADA' | 'RECHAZADA';
}

export interface Alerta {
  id: string;
  tipo: 'VENCIMIENTO' | 'PENDIENTE' | 'URGENTE' | 'INFO';
  mensaje: string;
  fechaLimite?: string;
  leida: boolean;
}

export interface TimelineEvent {
  id: string;
  licitacionId: string;
  fecha: string;
  titulo: string;
  descripcion: string;
  tipo: 'HITO' | 'GESTION' | 'ALERTA' | 'ESTADO';
  estado?: EstadoLicitacion;
}

// Estadísticas del dashboard
export interface DashboardStats {
  totalLicitaciones: number;
  enProceso: number;
  adjudicadas: number;
  desiertas: number;
  montoTotalComprometido: number;
  alertasPendientes: number;
  licitacionesPorVencer: Licitacion[];
}
