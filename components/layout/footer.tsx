import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { KakaotalkIcon } from '@/components/icons/kakaotalk-icon';

export default function Footer() {
  return (
    <footer className="bg-muted py-8">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Jinni’s Coffee. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-4">
          <Link href="https://www.instagram.com/jinnis_coffee" target="_blank" aria-label="Instagram">
            <Instagram className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
          </Link>
          <Link href="#" aria-label="KakaoTalk">
            <KakaotalkIcon className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
