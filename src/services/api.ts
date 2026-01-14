// Servicio de API para conectar con el backend FastAPI
// Los endpoints están preparados para cuando se implemente el backend

import type { 
  Licitacion, 
  Gestion, 
  Contrato, 
  Presupuesto, 
  Factura,
  DashboardStats,
  Multa,
  Garantia
} from '@/types/licitacion';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Helper para hacer peticiones
async function fetchApi<T>(
  endpoint: string, 
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Error ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

// ==================== LICITACIONES ====================

export const licitacionesApi = {
  // GET /api/licitaciones
  getAll: () => fetchApi<Licitacion[]>('/licitaciones'),
  
  // GET /api/licitaciones/:id
  getById: (id: string) => fetchApi<Licitacion>(`/licitaciones/${id}`),
  
  // POST /api/licitaciones
  create: (data: Omit<Licitacion, 'id' | 'fechaCreacion' | 'fechaActualizacion'>) => 
    fetchApi<Licitacion>('/licitaciones', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // PUT /api/licitaciones/:id
  update: (id: string, data: Partial<Licitacion>) => 
    fetchApi<Licitacion>(`/licitaciones/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  // DELETE /api/licitaciones/:id
  delete: (id: string) => 
    fetchApi<void>(`/licitaciones/${id}`, {
      method: 'DELETE',
    }),

  // PUT /api/licitaciones/:id/estado
  updateEstado: (id: string, estado: string) =>
    fetchApi<Licitacion>(`/licitaciones/${id}/estado`, {
      method: 'PUT',
      body: JSON.stringify({ estado }),
    }),

  // POST /api/licitaciones/:id/relicitar
  relicitar: (id: string) =>
    fetchApi<Licitacion>(`/licitaciones/${id}/relicitar`, {
      method: 'POST',
    }),
};

// ==================== GESTIONES ====================

export const gestionesApi = {
  // GET /api/gestiones?licitacionId=:id
  getByLicitacion: (licitacionId: string) => 
    fetchApi<Gestion[]>(`/gestiones?licitacionId=${licitacionId}`),
  
  // GET /api/gestiones/:id
  getById: (id: string) => fetchApi<Gestion>(`/gestiones/${id}`),
  
  // POST /api/gestiones
  create: (data: Omit<Gestion, 'id' | 'createdAt'>) => 
    fetchApi<Gestion>('/gestiones', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // DELETE /api/gestiones/:id
  delete: (id: string) => 
    fetchApi<void>(`/gestiones/${id}`, {
      method: 'DELETE',
    }),
};

// ==================== CONTRATOS ====================

export const contratosApi = {
  // GET /api/contratos?licitacionId=:id
  getByLicitacion: (licitacionId: string) => 
    fetchApi<Contrato[]>(`/contratos?licitacionId=${licitacionId}`),
  
  // GET /api/contratos/:id
  getById: (id: string) => fetchApi<Contrato>(`/contratos/${id}`),
  
  // POST /api/contratos
  create: (data: Omit<Contrato, 'id'>) => 
    fetchApi<Contrato>('/contratos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // PUT /api/contratos/:id
  update: (id: string, data: Partial<Contrato>) => 
    fetchApi<Contrato>(`/contratos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // POST /api/contratos/:id/acta-inicio
  registrarActaInicio: (id: string, data: { acta: string; fecha: string }) =>
    fetchApi<Contrato>(`/contratos/${id}/acta-inicio`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ==================== MULTAS ====================

export const multasApi = {
  // GET /api/multas?contratoId=:id
  getByContrato: (contratoId: string) => 
    fetchApi<Multa[]>(`/multas?contratoId=${contratoId}`),
  
  // POST /api/multas
  create: (data: Omit<Multa, 'id'>) => 
    fetchApi<Multa>('/multas', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // PUT /api/multas/:id
  update: (id: string, data: Partial<Multa>) => 
    fetchApi<Multa>(`/multas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ==================== GARANTÍAS ====================

export const garantiasApi = {
  // GET /api/garantias?contratoId=:id
  getByContrato: (contratoId: string) => 
    fetchApi<Garantia[]>(`/garantias?contratoId=${contratoId}`),
  
  // POST /api/garantias
  create: (data: Omit<Garantia, 'id'>) => 
    fetchApi<Garantia>('/garantias', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ==================== PRESUPUESTOS ====================

export const presupuestosApi = {
  // GET /api/presupuestos?licitacionId=:id
  getByLicitacion: (licitacionId: string) => 
    fetchApi<Presupuesto[]>(`/presupuestos?licitacionId=${licitacionId}`),
  
  // GET /api/presupuestos/:id
  getById: (id: string) => fetchApi<Presupuesto>(`/presupuestos/${id}`),
  
  // POST /api/presupuestos
  create: (data: Omit<Presupuesto, 'id' | 'facturas'>) => 
    fetchApi<Presupuesto>('/presupuestos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // PUT /api/presupuestos/:id
  update: (id: string, data: Partial<Presupuesto>) => 
    fetchApi<Presupuesto>(`/presupuestos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ==================== FACTURAS ====================

export const facturasApi = {
  // GET /api/facturas?presupuestoId=:id
  getByPresupuesto: (presupuestoId: string) => 
    fetchApi<Factura[]>(`/facturas?presupuestoId=${presupuestoId}`),
  
  // POST /api/facturas
  create: (data: Omit<Factura, 'id'>) => 
    fetchApi<Factura>('/facturas', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // PUT /api/facturas/:id/pagar
  marcarPagada: (id: string, fechaPago: string) => 
    fetchApi<Factura>(`/facturas/${id}/pagar`, {
      method: 'PUT',
      body: JSON.stringify({ fechaPago }),
    }),
};

// ==================== DASHBOARD ====================

export const dashboardApi = {
  // GET /api/dashboard/stats
  getStats: () => fetchApi<DashboardStats>('/dashboard/stats'),
  
  // GET /api/dashboard/alertas
  getAlertas: () => fetchApi<{ licitacionId: string; alertas: any[] }[]>('/dashboard/alertas'),
};

// ==================== TIMELINE ====================

export const timelineApi = {
  // GET /api/timeline/:licitacionId
  getByLicitacion: (licitacionId: string) => 
    fetchApi<any[]>(`/timeline/${licitacionId}`),
};
