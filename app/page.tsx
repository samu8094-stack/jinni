
'use client';

import { categorizeMenuItems, type CategorizeMenuItemsInput, type CategorizeMenuItemsOutput } from '@/ai/flows/categorize-menu-items';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import MenuSection from '@/components/sections/menu';
import SpecialsSection from '@/components/sections/specials';
import TestimonialsSection from '@/components/sections/testimonials';
import GallerySection from '@/components/sections/gallery';
import LocationSection from '@/components/sections/location';
import QuickActionsSection from '@/components/sections/quick-actions';
import FaqSection from '@/components/sections/faq';
import {useEffect, useState} from 'react';
import { Coffee, GlassWater, Cookie, Sparkles, Leaf, Milk, CupSoda, CakeSlice } from 'lucide-react';

const menuItems: CategorizeMenuItemsInput = [
  { name: 'Espresso', description: 'Un shot intenso y aromático de nuestro blend de la casa.' },
  { name: 'Latte', description: 'Espresso con leche vaporizada y una fina capa de espuma.' },
  { name: 'Cold Brew Clásico', description: 'Café macerado en frío por 12 horas, suave y refrescante.' },
  { name: 'Bubble Tea de Taro', description: 'Té con leche de taro y perlas de tapioca.' },
  { name: 'Matcha Latte', description: 'Té verde matcha de grado ceremonial con leche vaporizada.' },
  { name: 'Mochi de Sésamo Negro', description: 'Pastel de arroz japonés relleno de pasta de sésamo negro.' },
  { name: 'Macaron de Vainilla', description: 'Clásico macaron francés con ganache de vainilla de Madagascar.' },
  { name: 'Dalgona Coffee', description: 'Edición limitada de café batido sobre leche fría.' },
  { name: 'Yuzu Americano', description: 'Americano frío con un toque cítrico de yuzu.' }
];

const allItemsWithIcons = [
  { 
    name: 'Espresso', 
    description: 'Un shot intenso y aromático de nuestro blend de la casa.',
    Icon: Coffee
  },
  { 
    name: 'Latte', 
    description: 'Espresso con leche vaporizada y una fina capa de espuma.',
    Icon: Coffee
  },
    { 
    name: 'Cold Brew Clásico', 
    description: 'Café macerado en frío por 12 horas, suave y refrescante.',
    Icon: GlassWater
  },
  { 
    name: 'Bubble Tea de Taro', 
    description: 'Té con leche de taro y perlas de tapioca.',
    Icon: Milk
  },
  { 
    name: 'Matcha Latte', 
    description: 'Té verde matcha de grado ceremonial con leche vaporizada.',
    Icon: Leaf
  },
  { 
    name: 'Mochi de Sésamo Negro', 
    description: 'Pastel de arroz japonés relleno de pasta de sésamo negro.',
    Icon: Cookie
  },
  { 
    name: 'Macaron de Vainilla', 
    description: 'Clásico macaron francés con ganache de vainilla de Madagascar.',
    Icon: Cookie
  },
  { 
    name: 'Dalgona Coffee', 
    description: 'Edición limitada de café batido sobre leche fría.',
    Icon: Sparkles
  },
  { 
    name: 'Yuzu Americano', 
    description: 'Americano frío con un toque cítrico de yuzu.',
    Icon: CupSoda
  }
];

export default function Home() {
  const [categorizedMenu, setCategorizedMenu] = useState<CategorizeMenuItemsOutput>({});
  const [categorizedMenuWithIcons, setCategorizedMenuWithIcons] = useState<Record<string, (typeof allItemsWithIcons)>>({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const processMenu = async () => {
      let menu: CategorizeMenuItemsOutput = {};
      try {
        menu = await categorizeMenuItems(menuItems);
      } catch (error) {
        console.error("Error categorizing menu items:", error);
        // Fallback to manual categorization if AI fails
        menu = {
          'Café de especialidad': [menuItems[0], menuItems[1], menuItems[4]],
          'Bebidas frías': [menuItems[2], menuItems[3], menuItems[8]],
          'Pastelería': [menuItems[5], menuItems[6]],
          'Ediciones limitadas': [menuItems[7]]
        };
      }
      setCategorizedMenu(menu);

      // Add icons to categorized menu
      const menuWithIcons = Object.entries(menu).reduce((acc, [category, items]) => {
        acc[category] = items.map(item => {
          const fullItem = allItemsWithIcons.find(i => i.name === item.name);
          return fullItem || { ...item, Icon: Coffee };
        });
        return acc;
      }, {} as Record<string, (typeof allItemsWithIcons)>);
      setCategorizedMenuWithIcons(menuWithIcons);
    };

    processMenu();
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <div className="container px-4 md:px-6 space-y-12 md:space-y-20 lg:space-y-24">
          <AboutSection />
          <MenuSection initialMenu={categorizedMenuWithIcons} allItems={allItemsWithIcons} />
          <SpecialsSection />
          <TestimonialsSection />
          <GallerySection />
          <LocationSection />
          <QuickActionsSection />
          <FaqSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
