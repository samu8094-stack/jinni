"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Coffee } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'bg-primary/90 shadow-md backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Coffee className={cn('h-6 w-6', scrolled ? 'text-primary-foreground' : 'text-primary')} />
          <span className={cn('font-headline text-lg font-bold', scrolled ? 'text-primary-foreground' : 'text-primary')}>
            Jinni’s Coffee
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#menu" className={cn('text-sm font-medium transition-colors', scrolled ? 'text-primary-foreground hover:text-accent' : 'text-primary hover:text-accent-foreground')}>
            Menú
          </Link>
          <Link href="#sobre-nosotros" className={cn('text-sm font-medium transition-colors', scrolled ? 'text-primary-foreground hover:text-accent' : 'text-primary hover:text-accent-foreground')}>
            Sobre Nosotros
          </Link>
          <Link href="#ubicacion" className={cn('text-sm font-medium transition-colors', scrolled ? 'text-primary-foreground hover:text-accent' : 'text-primary hover:text-accent-foreground')}>
            Contacto
          </Link>
        </nav>
        <Button asChild variant={scrolled ? 'secondary' : 'default'} size="sm">
          <Link href="#pedido">Hacer Pedido</Link>
        </Button>
      </div>
    </header>
  );
}
