"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  
  return (
    <nav className="bg-amber-900/95 text-amber-50 py-4 px-6 flex justify-between items-center shadow-lg border-b-4 border-amber-950 sticky top-0 z-40">
      <h1 className="text-2xl font-bold">🌿 Pokémon Forest</h1>
      <div className="space-x-6">
        <Link 
          href="/" 
          className={`font-semibold transition-colors ${pathname === '/' ? 'text-yellow-300' : 'hover:text-yellow-300'}`}
        >
          Home
        </Link>
        <Link 
          href="/about" 
          className={`font-semibold transition-colors ${pathname === '/about' ? 'text-yellow-300' : 'hover:text-yellow-300'}`}
        >
          About
        </Link>
      </div>
    </nav>
  );
}