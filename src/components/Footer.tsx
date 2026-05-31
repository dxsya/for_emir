const Footer = () => {
  return (
    <footer className="border-t border-stone-200 bg-cream-dark py-6">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium uppercase tracking-wider text-stone-500">
          <a href="#" className="hover:text-stone-700 transition-colors">Terms of Service</a>
          <span className="text-stone-300">|</span>
          <a href="#" className="hover:text-stone-700 transition-colors">Privacy Policy</a>
          <span className="text-stone-300">|</span>
          <a href="#" className="hover:text-stone-700 transition-colors">Shipping Info</a>
          <span className="text-stone-300">|</span>
          <a href="#" className="hover:text-stone-700 transition-colors">Contact Us</a>
        </div>
        <p className="mt-3 text-xs text-stone-400">
          &copy; 2026 The Artisan Kiln. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
