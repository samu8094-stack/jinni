import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Coffee, Sparkles, Leaf } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative h-[80dvh] w-full flex items-center justify-center text-center text-primary-foreground -mt-16 pt-16">
      <div className="absolute inset-0 bg-primary -z-10" />
      <div className="absolute inset-0 bg-grid-slate-100/[0.05] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)] -z-10" />
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4">
           <div className="flex gap-4">
            <Coffee className="h-10 w-10 text-secondary" />
            <Sparkles className="h-10 w-10 text-secondary" />
            <Leaf className="h-10 w-10 text-secondary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl !text-primary-foreground">
            Jinni’s Coffee
          </h1>
          <p className="max-w-[700px] text-lg md:text-xl text-primary-foreground/90">
            Café de especialidad con inspiración asiática
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button asChild size="lg" variant="secondary">
              <Link href="#menu">Ver Menú</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="#pedido">Hacer Pedido</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
