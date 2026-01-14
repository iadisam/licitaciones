import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Construction, Calendar } from 'lucide-react';

export default function Adjudicacion() {
  return (
    <MainLayout 
      title="Adjudicación" 
      subtitle="Proceso de adjudicación de licitaciones"
    >
      <div className="space-y-6 animate-fade-in">
        <Card className="border-dashed border-2">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle className="flex items-center gap-2">
                  Módulo de Adjudicación
                  <Badge variant="secondary" className="text-xs">
                    Versión 2
                  </Badge>
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Este módulo estará disponible en la próxima versión
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Construction className="w-16 h-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">En Desarrollo</h3>
              <p className="text-muted-foreground max-w-md mb-6">
                El módulo de adjudicación permitirá gestionar el proceso completo de adjudicación 
                de licitaciones, incluyendo evaluación de ofertas, selección de proveedores y 
                emisión de resoluciones.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl mt-4">
                <div className="p-4 rounded-lg bg-muted/50 text-left">
                  <h4 className="font-medium text-sm mb-1">Evaluación de Ofertas</h4>
                  <p className="text-xs text-muted-foreground">
                    Matriz de evaluación según criterios técnicos y económicos
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 text-left">
                  <h4 className="font-medium text-sm mb-1">Cuadro Comparativo</h4>
                  <p className="text-xs text-muted-foreground">
                    Comparación automatizada de oferentes y puntajes
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 text-left">
                  <h4 className="font-medium text-sm mb-1">Resolución</h4>
                  <p className="text-xs text-muted-foreground">
                    Generación de actas y resoluciones de adjudicación
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-8 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>Disponible próximamente</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
