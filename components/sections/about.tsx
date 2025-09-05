import { Users, Target, Coffee } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutSection() {
  return (
    <section id="sobre-nosotros">
      <Card>
        <CardContent className="p-6 md:p-8 lg:p-12">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Sobre Nosotros</h2>
              <p className="text-muted-foreground leading-relaxed">
                Combinamos café de especialidad con pastelería artesanal y bebidas inspiradas en Asia: 
                cold brew, bubble tea, mochi y macarons en Buenos Aires.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nuestra pasión es crear un espacio donde la cultura del café de alta calidad se encuentra con sabores únicos y una estética cuidada, ofreciendo una experiencia memorable en cada visita.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center gap-2">
                <Coffee className="h-12 w-12 text-primary" />
                <h3 className="font-bold">Café de Especialidad</h3>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Users className="h-12 w-12 text-primary" />
                <h3 className="font-bold">Cultura y Comunidad</h3>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Target className="h-12 w-12 text-primary" />
                <h3 className="font-bold">Inspiración Asiática</h3>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
