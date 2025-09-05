import { Card, CardContent } from '@/components/ui/card';
import { Clock, MapPin, Phone, ShoppingCart } from 'lucide-react';
import { KakaotalkIcon } from '@/components/icons/kakaotalk-icon';

export default function LocationSection() {
  const gmapsUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.82779774577!2d-58.4116016847698!3d-34.60851998045842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca5f43da0221%3A0x8613426c1e3a1b7a!2sMor%C3%B3n%203322%2C%20C1417%20CABA%2C%20Argentina!5e0!3m2!1sen!2sus!4v1678886400000";

  return (
    <section id="ubicacion" className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Visitanos</h2>
        <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed">
          Encontrá tu nuevo rincón favorito en Buenos Aires.
        </p>
      </div>
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
          <CardContent className="p-6 md:p-8 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Ubicación y Horarios</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                  <span>Morón 3322, 1° Piso, Buenos Aires (CABA)</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                  <span>Lunes a Sábado: 7:00 – 17:00 h</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
               <h3 className="text-2xl font-bold">Delivery y Contacto</h3>
               <div className="space-y-3 text-muted-foreground">
                <div className="flex items-start gap-3">
                    <ShoppingCart className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Delivery en un radio de 4 cuadras y Take-Out disponible.</span>
                </div>
                <div className="flex items-start gap-3">
                    <KakaotalkIcon className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>KakaoTalk: @jinniscoffee</span>
                </div>
                 <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Tel: 15-2818-4994</span>
                </div>
               </div>
            </div>
          </CardContent>
          <div className="w-full h-80 md:h-full min-h-[300px]">
            <iframe
              src={gmapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Jinni's Coffee"
            ></iframe>
          </div>
        </div>
      </Card>
    </section>
  );
}
