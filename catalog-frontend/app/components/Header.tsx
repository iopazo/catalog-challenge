import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User } from 'lucide-react';

interface HeaderProps {
  onSearch: (query: string) => void;
  initialQuery?: string;
}

export default function Header({ onSearch, initialQuery = '' }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className='sticky top-0 z-50 bg-blue-600 shadow-md'>
      <div className='max-w-7xl mx-auto px-4 py-3'>
        <div className='flex items-center justify-between gap-4'>
          <Link href='/' className='flex items-center gap-2'>
            <span className='text-white text-2xl font-bold'>Catálogo</span>
          </Link>

          <form onSubmit={handleSubmit} className='flex-1 max-w-2xl'>
            <div className='relative'>
              <input
                type='text'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Buscar productos...'
                className='w-full py-2 px-4 pr-12 rounded-full text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-300'
              />
              <button
                type='submit'
                className='absolute right-2 top-1/2 -translate-y-1/2 bg-blue-500 hover:bg-blue-700 text-white p-2 rounded-full transition-colors'
              >
                <Search className='h-5 w-5' />
              </button>
            </div>
          </form>

          <div className='flex items-center gap-4'>
            <button className='text-white hover:text-blue-200 transition-colors'>
              <ShoppingCart className='h-6 w-6' />
            </button>
            <button className='text-white hover:text-blue-200 transition-colors'>
              <User className='h-6 w-6' />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
