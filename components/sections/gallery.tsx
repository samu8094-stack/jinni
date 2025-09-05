import { Card, CardContent } from '@/components/ui/card';
import { Camera, Coffee, Heart, Wind, Feather, Sparkles } from 'lucide-react';

const galleryIcons = [
  { icon: Coffee, label: 'Aroma' },
  { icon: Sparkles, label: 'Magia' },
  { icon: Heart, label: 'Pasión' },
  { icon: Camera, label: 'Momentos' },
  { icon: Feather, label: 'Ligereza' },
  { icon: Wind, label: 'Fresco' },
];

export default function GallerySection() {
  return (
    <section id="galeria" className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Nuestra Esencia</h2>
        <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed">
          Un vistazo a nuestro mundo, donde cada detalle cuenta.
        </p>
      </div>
      <Card>
        <CardContent className="p-6 sm:p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {galleryIcons.map((item, index) => (
              <div key={index} className="flex flex-col items-center justify-center gap-3 p-4 border rounded-lg bg-card hover:shadow-lg transition-shadow">
                <item.icon className="h-12 w-12 text-primary" />
                <span className="font-medium text-sm text-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
