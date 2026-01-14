// Hook para gestionar licitaciones con estado local (mock) o API real
import { useState, useEffect, useCallback } from 'react';
import type { Licitacion, Gestion, EstadoLicitacion, TimelineEvent } from '@/types/licitacion';
import { 
  mockLicitaciones, 
  mockGestiones, 
  mockTimeline,
  mockDashboardStats,
  delay, 
  generateId 
} from '@/lib/mockData';

// Flag para usar API real o mock
const USE_REAL_API = false;

export function useLicitaciones() {
  const [licitaciones, setLicitaciones] = useState<Licitacion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLicitaciones = useCallback(async () => {
    setLoading(true);
    try {
      if (USE_REAL_API) {
        // TODO: Usar API real
        // const data = await licitacionesApi.getAll();
        // setLicitaciones(data);
      } else {
        await delay(300);
        setLicitaciones(mockLicitaciones);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar licitaciones');
    } finally {
      setLoading(false);
    }
  }, []);

  const createLicitacion = useCallback(async (data: Omit<Licitacion, 'id' | 'fechaCreacion' | 'fechaActualizacion'>) => {
    try {
      if (USE_REAL_API) {
        // TODO: Usar API real
      } else {
        const newLicitacion: Licitacion = {
          ...data,
          id: generateId(),
          fechaCreacion: new Date().toISOString().split('T')[0],
          fechaActualizacion: new Date().toISOString().split('T')[0],
        };
        setLicitaciones(prev => [...prev, newLicitacion]);
        return newLicitacion;
      }
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al crear licitación');
    }
  }, []);

  const updateLicitacion = useCallback(async (id: string, data: Partial<Licitacion>) => {
    try {
      if (USE_REAL_API) {
        // TODO: Usar API real
      } else {
        setLicitaciones(prev => prev.map(lic => 
          lic.id === id 
            ? { ...lic, ...data, fechaActualizacion: new Date().toISOString().split('T')[0] }
            : lic
        ));
      }
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al actualizar licitación');
    }
  }, []);

  const updateEstado = useCallback(async (id: string, estado: EstadoLicitacion) => {
    await updateLicitacion(id, { estado });
  }, [updateLicitacion]);

  const deleteLicitacion = useCallback(async (id: string) => {
    try {
      if (USE_REAL_API) {
        // TODO: Usar API real
      } else {
        setLicitaciones(prev => prev.filter(lic => lic.id !== id));
      }
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error al eliminar licitación');
    }
  }, []);

  useEffect(() => {
    fetchLicitaciones();
  }, [fetchLicitaciones]);

  return {
    licitaciones,
    loading,
    error,
    fetchLicitaciones,
    createLicitacion,
    updateLicitacion,
    updateEstado,
    deleteLicitacion,
  };
}

export function useGestiones(licitacionId?: string) {
  const [gestiones, setGestiones] = useState<Gestion[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchGestiones = useCallback(async () => {
    setLoading(true);
    try {
      if (USE_REAL_API) {
        // TODO: Usar API real
      } else {
        await delay(200);
        const filtered = licitacionId 
          ? mockGestiones.filter(g => g.licitacionId === licitacionId)
          : mockGestiones;
        setGestiones(filtered);
      }
    } catch (err) {
      console.error('Error fetching gestiones:', err);
    } finally {
      setLoading(false);
    }
  }, [licitacionId]);

  const createGestion = useCallback(async (data: Omit<Gestion, 'id' | 'createdAt'>) => {
    const newGestion: Gestion = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setGestiones(prev => [newGestion, ...prev]);
    return newGestion;
  }, []);

  useEffect(() => {
    fetchGestiones();
  }, [fetchGestiones]);

  return {
    gestiones,
    loading,
    fetchGestiones,
    createGestion,
  };
}

export function useTimeline(licitacionId: string) {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTimeline = async () => {
      setLoading(true);
      try {
        await delay(200);
        const filtered = mockTimeline.filter(e => e.licitacionId === licitacionId);
        setEvents(filtered.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()));
      } catch (err) {
        console.error('Error fetching timeline:', err);
      } finally {
        setLoading(false);
      }
    };
    
    if (licitacionId) {
      fetchTimeline();
    }
  }, [licitacionId]);

  return { events, loading };
}

export function useDashboardStats() {
  const [stats, setStats] = useState(mockDashboardStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        await delay(300);
        setStats(mockDashboardStats);
      } catch (err) {
        console.error('Error fetching stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading };
}
