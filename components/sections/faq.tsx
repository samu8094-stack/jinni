import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';

const faqs = [
  {
    question: '¿Tienen opciones veganas y sin gluten?',
    answer: 'Sí, ofrecemos leche de avena, almendras y soja para todas nuestras bebidas. También contamos con una selección de pastelería vegana y opciones sin TACC. Preguntá a nuestro staff por las opciones del día.',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer: 'Aceptamos efectivo, tarjetas de débito y crédito (Visa, MasterCard, Amex) y pagos a través de Mercado Pago (QR).',
  },
  {
    question: '¿Puedo reservar una mesa?',
    answer: 'Sí, aceptamos reservas para grupos de 4 o más personas. Podés hacerlo a través de nuestro teléfono o link de WhatsApp.',
  },
  {
    question: '¿Venden café en grano?',
    answer: '¡Por supuesto! Tenemos una selección de nuestros granos de especialidad de origen único y blends de la casa para que disfrutes de Jinni\'s Coffee en tu hogar. Podemos molerlo en el momento según tu método de preparación.',
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Preguntas Frecuentes</h2>
        <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed">
          Resolvemos tus dudas para que tu experiencia sea perfecta.
        </p>
      </div>
      <Card>
        <CardContent className="p-6">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-bold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
}
