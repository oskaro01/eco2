import { ArrowRight } from 'lucide-react';
import { useRef, useEffect } from 'react';

export default function CTASection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.2 }
    );
    const children = ref.current?.querySelectorAll('.section-fade-in');
    children?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative py-32 bg-obsidian overflow-hidden" ref={ref}>
      {/* Chromatic glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse,rgba(122,29,21,0.35)_0%,transparent_70%)]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
        <div className="section-fade-in">
          <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-6">// Ready to Begin?</p>
          <h2 className="text-4xl md:text-6xl font-black text-data-white mb-6 leading-tight" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Ready to Master<br />
            <span className="text-kinetic-red">AI-Powered</span> E-Commerce?
          </h2>
          <p className="text-system-gray text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Join 635+ students who are already building profitable e-commerce operations using AI. Your transformation starts today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo('pricing')}
              className="btn-red px-10 py-4 rounded text-base font-bold flex items-center gap-2 justify-center animate-glow-pulse"
            >
              Enroll Now <ArrowRight size={16} />
            </button>
            <button
              onClick={() => scrollTo('curriculum')}
              className="px-10 py-4 rounded border border-white/10 text-data-white font-medium hover:border-white/30 hover:bg-white/5 transition-all text-base"
            >
              View Curriculum
            </button>
          </div>

          <p className="text-system-gray/50 text-xs mt-8 font-mono">7-day money-back guarantee · Lifetime access · Instant enrollment</p>
        </div>
      </div>
    </section>
  );
}