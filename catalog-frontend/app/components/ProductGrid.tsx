import { Frown } from 'lucide-react';
import { Product, ProductFilters } from '../types/product';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  filters: ProductFilters;
  onFilterChange: (filters: ProductFilters) => void;
  loading?: boolean;
}

export default function ProductGrid({
  products,
  totalElements,
  totalPages,
  currentPage,
  filters,
  onFilterChange,
  loading = false,
}: ProductGridProps) {
  const handleSortChange = (sort: string) => {
    onFilterChange({
      ...filters,
      sort,
      page: 0,
    });
  };

  const handlePageChange = (page: number) => {
    onFilterChange({
      ...filters,
      page,
    });
  };

  return (
    <div className='flex-1'>
      {/* Header con resultados y ordenamiento */}
      <div className='flex items-center justify-between mb-4 pb-4 border-b border-gray-200'>
        <div className='text-sm text-gray-600'>
          {filters.q ? (
            <span>
              Resultados para <strong>&quot;{filters.q}&quot;</strong> (
              {totalElements})
            </span>
          ) : (
            <span>{totalElements} productos</span>
          )}
        </div>

        <div className='flex items-center gap-2'>
          <span className='text-sm text-gray-600'>Ordenar por</span>
          <select
            value={filters.sort || 'name,asc'}
            onChange={(e) => handleSortChange(e.target.value)}
            className='border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800'
          >
            <option value='price,asc'>Menor precio</option>
            <option value='price,desc'>Mayor precio</option>
            <option value='name,asc'>Nombre A-Z</option>
            <option value='name,desc'>Nombre Z-A</option>
          </select>
        </div>
      </div>

      {/* Grid de productos */}
      {loading ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className='bg-gray-200 animate-pulse rounded-lg h-80'
            />
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className='text-center py-12'>
          <div className='text-gray-400 mb-4'>
            <Frown className='h-16 w-16 mx-auto' strokeWidth={1} />
          </div>
          <h3 className='text-lg font-medium text-gray-900'>
            No se encontraron productos
          </h3>
          <p className='text-gray-500 mt-1'>
            Intenta con otros filtros o términos de búsqueda
          </p>
        </div>
      )}

      {/* Paginación */}
      {totalPages > 1 && (
        <div className='mt-8 flex items-center justify-center gap-2'>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 0}
            className='px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            Anterior
          </button>

          <div className='flex gap-1'>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => handlePageChange(i)}
                className={`w-10 h-10 rounded text-sm font-medium transition-colors ${
                  i === currentPage
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= totalPages - 1}
            className='px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
