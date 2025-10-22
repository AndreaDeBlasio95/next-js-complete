/**
 * Products Layout
 *
 * Layout specifico per la sezione prodotti.
 * Questo layout viene applicato a tutte le pagine dentro /products.
 *
 * Concetti dimostrati:
 * - Nested Layouts: layout specifici per sezioni dell'app
 * - Layout Composition: questo layout si combina con il root layout
 * - Shared UI: elementi comuni solo per la sezione prodotti
 */

/**
 * ProductsLayout - Layout per la sezione prodotti
 *
 * @param children - Le pagine prodotti che verranno renderizzate
 *
 * Questo layout:
 * 1. Si combina con il root layout (Navigation + Footer rimangono)
 * 2. Aggiunge elementi specifici per la sezione prodotti
 * 3. Viene applicato a /products e /products/[id]
 */
export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      {/* 
        Header della sezione prodotti
        Questo header appare in tutte le pagine della sezione /products
      */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Catalogo Prodotti</h1>
        <p className="text-blue-100">
          Esplora la nostra selezione di prodotti. Clicca su un prodotto per
          vedere i dettagli.
        </p>
      </div>

      {/* 
        Breadcrumb o altri elementi comuni
        Potresti aggiungere qui breadcrumb, filtri, o altri elementi
        che vuoi mostrare in tutte le pagine prodotti
      */}

      {/* 
        Children - qui vengono renderizzate le pagine specifiche:
        - /products -> page.tsx (lista prodotti)
        - /products/[id] -> [id]/page.tsx (dettaglio prodotto)
      */}
      {children}

      {/* 
        Nota sui Nested Layouts:
        - Il root layout (Navigation + Footer) avvolge tutto
        - Questo layout aggiunge elementi specifici per /products
        - Le singole pagine vengono renderizzate in {children}
        - Quando navighi tra /products e /products/1, solo {children} cambia
        - Il resto del layout rimane montato (performance migliore)
      */}
    </div>
  );
}
