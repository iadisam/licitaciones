import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Dashboard from "./pages/Dashboard";
import Licitaciones from "./pages/Licitaciones";
import LicitacionDetail from "./pages/LicitacionDetail";
import Seguimiento from "./pages/Seguimiento";
import Adjudicacion from "./pages/Adjudicacion";
import Contratos from "./pages/Contratos";
import Presupuestos from "./pages/Presupuestos";
import Alertas from "./pages/Alertas";
import Configuracion from "./pages/Configuracion";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/licitaciones" element={<Licitaciones />} />
          <Route path="/licitaciones/nueva" element={<Licitaciones />} />
          <Route path="/licitaciones/:id" element={<LicitacionDetail />} />
          <Route path="/seguimiento" element={<Seguimiento />} />
          <Route path="/adjudicacion" element={<Adjudicacion />} />
          <Route path="/contratos" element={<Contratos />} />
          <Route path="/presupuestos" element={<Presupuestos />} />
          <Route path="/alertas" element={<Alertas />} />
          <Route path="/configuracion" element={<Configuracion />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
