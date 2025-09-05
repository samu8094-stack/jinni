'use client';

import { useState, useMemo, type ElementType } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

type MenuItem = {
  name: string;
  description: string;
  Icon: ElementType;
};

type CategorizedMenu = Record<string, MenuItem[]>;

type MenuSectionProps = {
  initialMenu: CategorizedMenu;
  allItems: MenuItem[];
};

export default function MenuSection({ initialMenu, allItems }: MenuSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', ...Object.keys(initialMenu)];

  const filteredItems = useMemo(() => {
    let items = activeCategory === 'Todos' ? allItems : initialMenu[activeCategory] || [];
    
    if (searchTerm.trim()) {
      items = (activeCategory === 'Todos' ? allItems : items).filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return items;
  }, [searchTerm, activeCategory, initialMenu, allItems]);

  return (
    <section id="menu" className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Menú Destacado</h2>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
          Explorá nuestras creaciones, desde el café más puro hasta delicias de inspiración asiática.
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar en el menú..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 -mb-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  onClick={() => setActiveCategory(category)}
                  className="whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.name} className="overflow-hidden group flex flex-col">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <item.Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>
                    {item.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
             {filteredItems.length === 0 && (
              <p className="text-muted-foreground col-span-full text-center py-8">No se encontraron productos.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
