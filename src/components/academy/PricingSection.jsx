import { Check, X, Star } from 'lucide-react';
import { useEffect, useRef } from 'react';

const basicFeatures = [
  { text: 'Full Course Access (All Modules)', included: true },
  { text: 'Lifetime Access to Content', included: true },
  { text: 'Certificate of Completion', included: true },
  { text: 'Community Access', included: true },
  { text: '1-on-1 Mentorship Sessions', included: false },
  { text: 'Live Weekly Q&A Sessions', included: false },
  { text: 'Done-For-You Templates', included: false },
  { text: 'Priority Support', included: false },
];

const premiumFeatures = [
  { text: 'Full Course Access (All Modules)', included: true },
  { text: 'Lifetime Access to Content', included: true },
  { text: 'Certificate of Completion', included: true },
  { text: 'Community Access', included: true },
  { text: '1-on-1 Mentorship Sessions', included: true },
  { text: 'Live Weekly Q&A Sessions', included: true },
  { text: 'Done-For-You Templates', included: true },
  { text: 'Priority Support', included: true },
];

export default function PricingSection() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    );
    const children = ref.current?.querySelectorAll('.section-fade-in');
    children?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" className="relative py-32 bg-obsidian" ref={ref}>
      <div className="pulse-line-h top-0" />

      {/* Bg glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(122,29,21,0.2)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="section-fade-in text-center mb-16">
          <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-4">// Choose Your Learning Path</p>
          <h2 className="text-4xl md:text-5xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Invest in Your Future
          </h2>
          <p className="text-system-gray mt-4 text-base max-w-xl mx-auto">One-time payment. Lifetime access. No subscriptions, no hidden fees.</p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Basic */}
          <div className="section-fade-in pulse-border rounded-2xl p-8 bg-surface-noir flex flex-col">
            <div className="mb-6">
              <p className="text-system-gray text-xs font-mono uppercase tracking-widest mb-2">Standard</p>
              <div className="flex items-start gap-1">
                <span className="text-system-gray text-xl font-mono mt-3">₦</span>
                <span className="text-6xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>73</span>
                <span className="text-system-gray text-xl font-mono mt-3">k</span>
              </div>
              <p className="text-system-gray text-sm mt-1">One-time payment</p>
            </div>

            <ul className="space-y-3 flex-1 mb-8">
              {basicFeatures.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  {f.included
                    ? <Check size={14} className="text-kinetic-red shrink-0" />
                    : <X size={14} className="text-white/20 shrink-0" />
                  }
                  <span className={f.included ? 'text-data-white' : 'text-white/25 line-through'}>{f.text}</span>
                </li>
              ))}
            </ul>

            <button className="btn-ghost-red w-full py-3.5 rounded font-bold text-sm">
              Select Plan
            </button>
          </div>

          {/* Premium */}
          <div className="section-fade-in relative rounded-2xl p-8 flex flex-col" style={{ background: 'var(--surface-noir)', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 0 0 1px rgba(255,59,45,0.25), 0 0 50px rgba(255,59,45,0.12), 0 0 100px rgba(255,59,45,0.05)' }}>
            {/* Badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1 bg-kinetic-red rounded-full">
              <Star size={10} fill="white" className="text-white" />
              <span className="text-white text-xs font-bold uppercase tracking-wider">Most Popular</span>
              <Star size={10} fill="white" className="text-white" />
            </div>

            <div className="mb-6 mt-2">
              <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-2">Premium</p>
              <div className="flex items-start gap-1">
                <span className="text-system-gray text-xl font-mono mt-3">₦</span>
                <span className="text-6xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>136</span>
                <span className="text-system-gray text-xl font-mono mt-3">k</span>
              </div>
              <p className="text-system-gray text-sm mt-1">One-time payment</p>
            </div>

            <ul className="space-y-3 flex-1 mb-8">
              {premiumFeatures.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check size={14} className="text-kinetic-red shrink-0" />
                  <span className="text-data-white">{f.text}</span>
                </li>
              ))}
            </ul>

            <button className="btn-red w-full py-3.5 rounded font-bold text-sm">
              Select Plan — Best Value
            </button>
          </div>
        </div>
      </div>

      <div className="pulse-line-h bottom-0" />
    </section>
  );
}