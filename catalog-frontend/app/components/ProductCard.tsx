'use client';

import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <Link href={`/product/${product.id}`} className="block">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
        {/* Badge de descuento */}
        {discount && (
          <div className="absolute top-2 left-2 z-10">
            <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
              -{discount}%
            </span>
          </div>
        )}

        {/* Imagen */}
        <div className="relative aspect-square bg-gray-100 flex items-center justify-center">
          <div className="text-gray-400 text-6xl">{product.name.charAt(0)}</div>
        </div>

        {/* Información */}
        <div className="p-4 flex flex-col flex-1">
          {/* Precio */}
          <div className="mb-2">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-gray-900">
                ${product.price.toLocaleString('es-CL')}
              </span>
              {product.oldPrice && (
                <span className="text-sm text-gray-500 line-through">
                  ${product.oldPrice.toLocaleString('es-CL')}
                </span>
              )}
            </div>
          </div>

          {/* Marca */}
          <span className="text-sm font-medium text-blue-600 mb-1">{product.brand}</span>

          {/* Nombre */}
          <h3 className="text-sm text-gray-700 line-clamp-2 flex-1">{product.name}</h3>

          {/* Stock */}
          <div className="mt-2">
            {product.stock > 0 ? (
              <span className="text-xs text-green-600">En stock ({product.stock})</span>
            ) : (
              <span className="text-xs text-red-600">Sin stock</span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
            }}
            className="mt-3 w-full py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded transition-colors flex items-center justify-center gap-1"
          >
            <Plus className="h-4 w-4" />
            Agregar
          </button>
        </div>
      </div>
    </Link>
  );
}
