import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Calendar, MessageCircle, Map } from 'lucide-react';

const actions = [
  {
    id: 'pedido',
    icon: ShoppingBag,
    label: 'Hacer Pedido',
    href: '#ubicacion',
  },
  {
    id: 'reservar',
    icon: Calendar,
    label: 'Reservar',
    href: '#ubicacion',
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'Contactar por WhatsApp',
    href: 'https://wa.me/5491128184994',
  },
  {
    id: 'mapas',
    icon: Map,
    label: 'Ver en Mapas',
    href: 'https://www.google.com/maps/place/Mor%C3%B3n+3322,+C1417+CABA,+Argentina',
  },
];

export default function QuickActionsSection() {
  return (
    <section id="pedido" className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">¿Listo para tu café?</h2>
        <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed">
          Acciones rápidas para que disfrutes de Jinni's Coffee a tu manera.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {actions.map((action) => (
          <Card key={action.id} className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6 flex flex-col items-center justify-center gap-4">
              <action.icon className="h-12 w-12 text-primary" />
              <Button asChild className="w-full" size="lg">
                <Link href={action.href} target={action.id === 'mapas' || action.id === 'whatsapp' ? '_blank' : '_self'}>
                  {action.label}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
