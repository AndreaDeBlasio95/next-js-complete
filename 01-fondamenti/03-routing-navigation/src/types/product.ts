/**
 * Product Types
 *
 * Definizioni TypeScript per i prodotti dell'applicazione.
 * Questi types garantiscono type safety in tutta l'applicazione.
 */

/**
 * ProductCategory - Categorie disponibili per i prodotti
 */
export type ProductCategory = "electronics" | "clothing" | "books" | "home";

/**
 * Product - Rappresenta un prodotto nel catalogo
 *
 * @property id - Identificatore unico del prodotto
 * @property name - Nome del prodotto
 * @property description - Descrizione dettagliata
 * @property price - Prezzo in euro
 * @property category - Categoria di appartenenza
 * @property imageUrl - URL dell'immagine del prodotto
 * @property inStock - Disponibilità in magazzino
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  imageUrl: string;
  inStock: boolean;
}
