/**
 * Mock Data - Prodotti
 *
 * Dati di esempio per dimostrare il routing dinamico e la gestione dei dati.
 * In un'applicazione reale, questi dati verrebbero da un database o API.
 */

import { Product } from "@/types/product";

/**
 * PRODUCTS - Array di prodotti mock
 *
 * Questi dati vengono usati per:
 * - Mostrare la lista prodotti in /products
 * - Generare le pagine statiche con generateStaticParams
 * - Mostrare i dettagli del singolo prodotto in /products/[id]
 */
export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: 'Laptop Pro 15"',
    description:
      "Potente laptop per professionisti con processore di ultima generazione, 16GB RAM e SSD da 512GB. Perfetto per sviluppo, design e multitasking.",
    price: 1299.99,
    category: "electronics",
    imageUrl: "/placeholder-laptop.jpg",
    inStock: true,
  },
  {
    id: "2",
    name: "Cuffie Wireless Premium",
    description:
      "Cuffie over-ear con cancellazione attiva del rumore, audio Hi-Fi e batteria che dura fino a 30 ore. Comfort eccezionale per lunghe sessioni.",
    price: 249.99,
    category: "electronics",
    imageUrl: "/placeholder-headphones.jpg",
    inStock: true,
  },
  {
    id: "3",
    name: "T-Shirt Cotone Organico",
    description:
      "T-shirt 100% cotone organico, morbida e traspirante. Disponibile in vari colori. Produzione sostenibile ed etica.",
    price: 29.99,
    category: "clothing",
    imageUrl: "/placeholder-tshirt.jpg",
    inStock: true,
  },
  {
    id: "4",
    name: "JavaScript: The Definitive Guide",
    description:
      "La guida completa a JavaScript, dal livello base agli argomenti avanzati. Include ES6+ e best practices moderne.",
    price: 49.99,
    category: "books",
    imageUrl: "/placeholder-book.jpg",
    inStock: false,
  },
  {
    id: "5",
    name: "Lampada da Scrivania LED",
    description:
      "Lampada LED regolabile con 3 livelli di luminosità e temperatura colore variabile. Design minimalista e moderno.",
    price: 39.99,
    category: "home",
    imageUrl: "/placeholder-lamp.jpg",
    inStock: true,
  },
  {
    id: "6",
    name: "Smartwatch Fitness",
    description:
      "Smartwatch con monitoraggio attività, frequenza cardiaca, GPS integrato e resistenza all'acqua. Autonomia di 7 giorni.",
    price: 199.99,
    category: "electronics",
    imageUrl: "/placeholder-watch.jpg",
    inStock: true,
  },
  {
    id: "7",
    name: "Jeans Slim Fit",
    description:
      "Jeans in denim stretch per massimo comfort. Vestibilità slim moderna e versatile per ogni occasione.",
    price: 79.99,
    category: "clothing",
    imageUrl: "/placeholder-jeans.jpg",
    inStock: true,
  },
  {
    id: "8",
    name: "React Patterns & Best Practices",
    description:
      "Impara i pattern avanzati di React, hooks personalizzati, performance optimization e architetture scalabili.",
    price: 44.99,
    category: "books",
    imageUrl: "/placeholder-react-book.jpg",
    inStock: true,
  },
];

/**
 * getProductById - Trova un prodotto per ID
 *
 * @param id - ID del prodotto da cercare
 * @returns Il prodotto trovato o undefined
 *
 * Questa funzione simula una query al database.
 * In produzione, questa sarebbe una chiamata API o query DB.
 */
export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

/**
 * getProductsByCategory - Filtra prodotti per categoria
 *
 * @param category - Categoria da filtrare
 * @returns Array di prodotti della categoria specificata
 */
export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}
