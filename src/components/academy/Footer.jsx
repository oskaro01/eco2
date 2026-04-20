import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative bg-obsidian border-t border-white/5">
      <div className="pulse-line-h top-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-kinetic-red flex items-center justify-center rounded-sm">
                <span className="text-white font-bold text-xs font-mono">E</span>
              </div>
              <span className="text-data-white font-semibold text-sm tracking-wider uppercase">Ecommerized</span>
            </div>
            <p className="text-system-gray text-sm leading-relaxed max-w-xs">
              Transforming ambitious Africans into AI-powered e-commerce managers.
            </p>
          </div>

          {/* Course */}
          <div>
            <p className="text-data-white text-xs font-mono uppercase tracking-widest mb-4">Course</p>
            <ul className="space-y-2.5">
              {[
                { label: 'Curriculum', id: 'curriculum' },
                { label: 'Pricing', id: 'pricing' },
                { label: 'Certificate', id: null },
                { label: 'Testimonials', id: 'testimonials' },
              ].map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => item.id && scrollTo(item.id)}
                    className="text-system-gray text-sm hover:text-data-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-data-white text-xs font-mono uppercase tracking-widest mb-4">Company</p>
            <ul className="space-y-2.5">
              {['About Us', 'Blog', 'Careers', 'Press'].map(item => (
                <li key={item}>
                  <button className="text-system-gray text-sm hover:text-data-white transition-colors">{item}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-data-white text-xs font-mono uppercase tracking-widest mb-4">Legal</p>
            <ul className="space-y-2.5">
              {['Privacy Policy', 'Terms of Use', 'Refund Policy', 'Contact Us'].map(item => (
                <li key={item}>
                  <button className="text-system-gray text-sm hover:text-data-white transition-colors">{item}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-system-gray text-xs font-mono">
            © {new Date().getFullYear()} Ecommerized Academy. All rights reserved.
          </p>
          <button
            onClick={scrollTop}
            className="w-8 h-8 rounded-full border border-white/20 hover:border-kinetic-red hover:bg-kinetic-red/10 flex items-center justify-center transition-all group"
            title="Back to top"
          >
            <ArrowUp size={14} className="text-system-gray group-hover:text-kinetic-red transition-colors" />
          </button>
        </div>
      </div>
    </footer>
  );
}