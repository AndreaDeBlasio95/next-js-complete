/**
 * Navigation Component
 *
 * Componente di navigazione che dimostra:
 * - Link component di Next.js per navigazione ottimizzata
 * - usePathname hook per determinare la pagina attiva
 * - Active states per evidenziare la pagina corrente
 * - Prefetching automatico dei link
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Navigation - Barra di navigazione principale
 *
 * Concetti dimostrati:
 * 1. Link Component: Sostituisce <a> per navigazione client-side
 * 2. usePathname: Hook per ottenere il path corrente
 * 3. Active States: Styling condizionale basato sulla route attiva
 * 4. Prefetching: Next.js precarica automaticamente le pagine linkate
 */
export default function Navigation() {
  // usePathname restituisce il path corrente (es. "/products" o "/products/1")
  const pathname = usePathname();

  /**
   * isActive - Determina se un link è attivo
   *
   * @param path - Il path da confrontare
   * @returns true se il path corrisponde alla route attiva
   *
   * Usiamo startsWith per /products perché vogliamo che sia attivo
   * anche nelle sottopagine come /products/1
   */
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  /**
   * getLinkClassName - Genera le classi CSS per i link
   *
   * @param path - Il path del link
   * @returns Stringa con le classi CSS appropriate
   *
   * I link attivi hanno uno stile diverso per indicare la pagina corrente
   */
  const getLinkClassName = (path: string) => {
    const baseClasses = "px-4 py-2 rounded-md transition-colors duration-200";
    const activeClasses = "bg-blue-600 text-white font-semibold";
    const inactiveClasses = "text-gray-700 hover:bg-gray-100";

    return `${baseClasses} ${isActive(path) ? activeClasses : inactiveClasses}`;
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              NextShop
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-4">
            {/*
              Link Component di Next.js:
              - Sostituisce <a> per navigazione client-side (no page reload)
              - Prefetching automatico: quando il link entra nel viewport,
                Next.js precarica la pagina in background
              - Migliora drasticamente la percezione di velocità
            */}
            <Link href="/" className={getLinkClassName("/")}>
              Home
            </Link>

            <Link href="/products" className={getLinkClassName("/products")}>
              Prodotti
            </Link>

            <Link href="/about" className={getLinkClassName("/about")}>
              Chi Siamo
            </Link>
          </div>
        </div>
      </div>

      {/*
        Nota sul Prefetching:
        - In produzione, Next.js precarica automaticamente i link visibili
        - Questo rende la navigazione quasi istantanea
        - Puoi disabilitarlo con prefetch={false} se necessario
        - Il prefetching avviene solo in produzione (npm run build && npm start)
      */}
    </nav>
  );
}
