import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-kinetic-red flex items-center justify-center rounded-sm">
            <span className="text-white font-bold text-sm font-mono">E</span>
          </div>
          <span className="text-data-white font-semibold text-sm tracking-wider uppercase">Ecommerized</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Features', id: 'features' },
            { label: 'Pricing', id: 'pricing' },
            { label: 'Curriculum', id: 'curriculum' },
            { label: 'Testimonials', id: 'testimonials' },
            { label: 'FAQ', id: 'faq' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="nav-link-hover text-system-gray hover:text-data-white text-sm font-medium transition-colors duration-200"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollTo('pricing')}
            className="btn-red px-5 py-2 rounded text-sm font-semibold"
          >
            Start Now
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button className="md:hidden text-data-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface-noir border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {[
            { label: 'Features', id: 'features' },
            { label: 'Pricing', id: 'pricing' },
            { label: 'Curriculum', id: 'curriculum' },
            { label: 'Testimonials', id: 'testimonials' },
            { label: 'FAQ', id: 'faq' },
          ].map(item => (
            <button key={item.id} onClick={() => scrollTo(item.id)} className="text-system-gray hover:text-data-white text-sm text-left">
              {item.label}
            </button>
          ))}
          <button onClick={() => scrollTo('pricing')} className="btn-red px-5 py-2 rounded text-sm font-semibold w-full mt-2">
            Start Now
          </button>
        </div>
      )}
    </nav>
  );
}