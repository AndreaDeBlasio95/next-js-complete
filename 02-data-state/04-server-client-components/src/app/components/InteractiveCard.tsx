/**
 * InteractiveCard
 *
 * Client Component usato all'interno di HybridExample.
 * Riceve dati come props dal Server Component parent e gestisce l'interattività.
 */

"use client";

import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

interface InteractiveCardProps {
  product: Product;
}

export default function InteractiveCard({ product }: InteractiveCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    alert(`Aggiunto al carrello: ${quantity}x ${product.name}`);
  };

  return (
    <div
      className={`
        border rounded-lg p-4 transition-all duration-200
        ${
          isHovered
            ? "border-purple-500 shadow-lg scale-105"
            : "border-gray-300"
        }
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h4 className="font-semibold text-gray-800 mb-2">{product.name}</h4>
      <p className="text-2xl font-bold text-purple-600 mb-2">
        €{product.price}
      </p>
      <p className="text-sm text-gray-600 mb-3">Disponibili: {product.stock}</p>

      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          -
        </button>
        <span className="font-medium">{quantity}</span>
        <button
          onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          +
        </button>
      </div>

      <button
        onClick={handleAddToCart}
        className="w-full px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
      >
        Aggiungi al carrello
      </button>
    </div>
  );
}
