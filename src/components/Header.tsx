'use client';

import { useAppSelector } from '@/store/hooks';
import { selectCartItems } from '@/store/cartSlice';

const Header = () => {
  const items = useAppSelector(selectCartItems);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = ['Home', 'Shop', 'Collections', 'About Us', 'FAQ', 'Gallery', 'Blog'];

  return (
    <header className="bg-cream border-b border-stone-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="font-serif text-2xl font-bold tracking-wide text-stone-800">
              THE ARTISAN KILN
            </h1>
            <p className="text-xs tracking-widest text-stone-500 uppercase">
              Handcrafted Ceramic Tiles
            </p>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button className="text-stone-600 hover:text-stone-900 transition-colors" aria-label="Search">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            {/* User */}
            <button className="text-stone-600 hover:text-stone-900 transition-colors" aria-label="Account">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            {/* Cart */}
            <button className="relative text-stone-600 hover:text-stone-900 transition-colors" aria-label="Cart">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-stone-800 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
