import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Ana L.',
    rating: 5,
    comment: 'El mejor cold brew de Buenos Aires. El ambiente es súper tranquilo para trabajar.',
    avatar: 'AL',
  },
  {
    name: 'Marcos P.',
    rating: 5,
    comment: 'Los mochis son increíbles, especialmente el de sésamo. ¡Volveré por más!',
    avatar: 'MP',
  },
  {
    name: 'Julieta R.',
    rating: 4,
    comment: 'Me encanta la inspiración asiática. El bubble tea es muy auténtico.',
    avatar: 'JR',
  },
];

const Rating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-secondary fill-secondary' : 'text-muted'}`}
      />
    ))}
  </div>
);

export default function TestimonialsSection() {
  return (
    <section id="reseñas" className="space-y-8">
       <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Qué dicen nuestros clientes</h2>
        <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed">
          Nos enorgullece el amor y apoyo de nuestra comunidad.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name}>
            <CardContent className="p-6 space-y-4">
              <Rating rating={testimonial.rating} />
              <blockquote className="text-foreground">“{testimonial.comment}”</blockquote>
              <div className="flex items-center gap-3 pt-2">
                <Avatar>
                  <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${testimonial.name}`} />
                  <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                </Avatar>
                <p className="text-sm font-semibold">{testimonial.name}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
