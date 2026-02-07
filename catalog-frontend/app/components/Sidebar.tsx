'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProductFilters } from '../types/product';

interface SidebarProps {
  categories: string[];
  brands: string[];
  filters: ProductFilters;
  onFilterChange: (filters: ProductFilters) => void;
}

export default function Sidebar({
  categories,
  brands,
  filters,
  onFilterChange,
}: SidebarProps) {
  const [minPrice, setMinPrice] = useState(filters.minPrice?.toString() || '');
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice?.toString() || '');
  const [expandedSections, setExpandedSections] = useState({
    price: true,
    category: true,
    brand: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleCategoryChange = (category: string) => {
    onFilterChange({
      ...filters,
      category: filters.category === category ? undefined : category,
      page: 0,
    });
  };

  const handleBrandChange = (brand: string) => {
    onFilterChange({
      ...filters,
      brand: filters.brand === brand ? undefined : brand,
      page: 0,
    });
  };

  const handlePriceApply = () => {
    onFilterChange({
      ...filters,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      page: 0,
    });
  };

  const handleClearFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    onFilterChange({
      q: filters.q,
      page: 0,
      size: filters.size,
    });
  };

  const handleStockChange = (inStock: boolean | undefined) => {
    onFilterChange({
      ...filters,
      inStock,
      page: 0,
    });
  };

  const hasActiveFilters =
    filters.category || filters.brand || filters.minPrice || filters.maxPrice || filters.inStock !== undefined;

  return (
    <aside className='w-64 bg-white border-r border-gray-200 p-4 h-fit sticky top-20'>
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-lg font-semibold text-gray-900'>Filtros</h2>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className='text-sm text-blue-600 hover:text-blue-800'
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Precio */}
      <div className='mb-4 border-b border-gray-200 pb-4'>
        <button
          onClick={() => toggleSection('price')}
          className='flex items-center justify-between w-full text-left'
        >
          <span className='font-medium text-gray-900'>Precio</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.price ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedSections.price && (
          <div className='mt-3 space-y-2'>
            <div className='flex gap-2'>
              <input
                type='number'
                placeholder='Min'
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className='w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800'
              />
              <span className='text-gray-400'>-</span>
              <input
                type='number'
                placeholder='Max'
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className='w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800'
              />
            </div>
            <button
              onClick={handlePriceApply}
              className='w-full py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors'
            >
              Aplicar
            </button>
          </div>
        )}
      </div>

      {/* Categoría */}
      <div className='mb-4 border-b border-gray-200 pb-4'>
        <button
          onClick={() => toggleSection('category')}
          className='flex items-center justify-between w-full text-left'
        >
          <span className='font-medium text-gray-900'>Categoría</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.category ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedSections.category && (
          <div className='mt-3 space-y-2 max-h-48 overflow-y-auto'>
            {categories.map((category) => (
              <label
                key={category}
                className='flex items-center gap-2 cursor-pointer'
              >
                <input
                  type='checkbox'
                  checked={filters.category === category}
                  onChange={() => handleCategoryChange(category)}
                  className='w-4 h-4 text-blue-600 rounded focus:ring-blue-500'
                />
                <span className='text-sm text-gray-700'>{category}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Marca */}
      <div className='mb-4 border-b border-gray-200 pb-4'>
        <button
          onClick={() => toggleSection('brand')}
          className='flex items-center justify-between w-full text-left'
        >
          <span className='font-medium text-gray-900'>Marca</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.brand ? 'rotate-180' : ''
            }`}
          />
        </button>
        {expandedSections.brand && (
          <div className='mt-3 space-y-2 max-h-48 overflow-y-auto'>
            {brands.map((brand) => (
              <label
                key={brand}
                className='flex items-center gap-2 cursor-pointer'
              >
                <input
                  type='checkbox'
                  checked={filters.brand === brand}
                  onChange={() => handleBrandChange(brand)}
                  className='w-4 h-4 text-blue-600 rounded focus:ring-blue-500'
                />
                <span className='text-sm text-gray-700'>{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Stock */}
      <div className='mb-4'>
        <span className='font-medium text-gray-900'>Disponibilidad</span>
        <div className='mt-3 space-y-2'>
          <label className='flex items-center gap-2 cursor-pointer'>
            <input
              type='radio'
              name='stock'
              checked={filters.inStock === undefined}
              onChange={() => handleStockChange(undefined)}
              className='w-4 h-4 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-sm text-gray-700'>Todos</span>
          </label>
          <label className='flex items-center gap-2 cursor-pointer'>
            <input
              type='radio'
              name='stock'
              checked={filters.inStock === true}
              onChange={() => handleStockChange(true)}
              className='w-4 h-4 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-sm text-gray-700'>Con stock</span>
          </label>
          <label className='flex items-center gap-2 cursor-pointer'>
            <input
              type='radio'
              name='stock'
              checked={filters.inStock === false}
              onChange={() => handleStockChange(false)}
              className='w-4 h-4 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-sm text-gray-700'>Sin stock</span>
          </label>
        </div>
      </div>
    </aside>
  );
}
