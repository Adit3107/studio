"use client"

import Link from 'next/link';
import { Home, MapPin, User, ShoppingCart } from 'lucide-react';
import { useCart } from '@/lib/store';

export default function Navbar() {
  const { items } = useCart();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">S</div>
          <span className="text-xl font-bold tracking-tight text-primary">SportSlot <span className="text-foreground">Pune</span></span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link href="/" className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors">
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/venues" className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors">
            <MapPin className="w-5 h-5" />
            <span className="text-[10px] font-medium">Venues</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors">
            <User className="w-5 h-5" />
            <span className="text-[10px] font-medium">Profile</span>
          </Link>
          
          {items.length > 0 && (
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-primary" />
              <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-in zoom-in">
                {items.length}
              </span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
