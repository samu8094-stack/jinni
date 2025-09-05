"use client";

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { CheckCircle, Drama, Sandwich } from 'lucide-react';

const specials = [
  {
    tag: 'Nuevo',
    name: 'Latte de Sésamo Negro',
    description: 'Nuestro latte clásico con un toque umami de pasta de sésamo negro tostado.',
    Icon: Drama,
  },
  {
    tag: 'Edición Limitada',
    name: 'Mochi Croissant',
    description: 'Una fusión única: la textura crujiente de un croissant con un corazón de mochi elástico.',
    Icon: Sandwich,
  },
];

export default function SpecialsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSpecial, setSelectedSpecial] = useState<(typeof specials)[0] | null>(null);

  const handleOpenModal = (special: (typeof specials)[0]) => {
    setSelectedSpecial(special);
    setIsModalOpen(true);
  };

  return (
    <section id="especiales" className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Especiales de Temporada</h2>
        <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed">
          No te pierdas nuestras creaciones exclusivas, disponibles por tiempo limitado.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {specials.map((special) => (
          <Card key={special.name} className="flex flex-col">
            <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
              <div className="p-4 bg-muted rounded-lg">
                <special.Icon className="h-10 w-10 text-primary" />
              </div>
              <div className="flex flex-col">
                 <Badge variant={special.tag === 'Nuevo' ? 'default' : 'secondary'} className="w-fit mb-1">{special.tag}</Badge>
                 <CardTitle>{special.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{special.description}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => handleOpenModal(special)}>Agregar al pedido</Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="text-green-500" />
              ¡Agregado! (Demo)
            </DialogTitle>
            <DialogDescription>
              {selectedSpecial?.name} ha sido agregado a tu pedido.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setIsModalOpen(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
