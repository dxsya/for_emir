'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShoppingCart from '@/components/ShoppingCart';
import DesignTool from '@/components/DesignTool';
import OrderSummary from '@/components/OrderSummary';
import MobileOrderForm from '@/components/MobileOrderForm';

export default function Home() {
  return (
    <>
      <Header />

      {/* Mobile layout */}
      <main className="flex-1 lg:hidden">
        <MobileOrderForm />
      </main>

      {/* Desktop layout - 3 columns */}
      <main className="hidden lg:block flex-1 py-6">
        <div className="mx-auto max-w-[1440px] px-6">
          {/* Title row with decorative tiles */}
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="text-2xl">🔷</span>
            <div className="text-center">
              <h1 className="font-serif text-2xl font-bold uppercase tracking-wider text-stone-800">
                Ceramic Tile Order Form
              </h1>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500">
                The Artisan Kiln
              </p>
            </div>
            <span className="text-2xl">🔷</span>
          </div>

          {/* Section heading */}
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-stone-700 border-b border-stone-300 pb-1">
            Shopping Cart &amp; Design Tool
          </h2>

          <div className="grid grid-cols-[minmax(320px,1fr)_auto_minmax(260px,320px)] gap-5 items-start">
            <ShoppingCart />
            <DesignTool />
            <OrderSummary />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
