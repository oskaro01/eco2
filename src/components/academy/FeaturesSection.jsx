import { useEffect, useRef } from 'react';
import { Bot, TrendingUp, ShoppingCart, Target, BarChart3, Zap, Globe, Users } from 'lucide-react';

const features = [
  { icon: Bot, title: 'AI Tools Mastery', desc: 'Leverage ChatGPT, Midjourney, and automation tools to 10x your productivity.' },
  { icon: ShoppingCart, title: 'Store Setup & Ops', desc: 'Build and run high-converting Shopify and local marketplace stores from scratch.' },
  { icon: Target, title: 'Paid Advertising', desc: 'Run profitable Meta, TikTok, and Google ad campaigns with real ROAS.' },
  { icon: TrendingUp, title: 'Product Research', desc: 'Find winning products using data-driven research and competitor intelligence.' },
  { icon: BarChart3, title: 'Analytics & KPIs', desc: 'Master ROAS, CLV, CAC, and every metric that separates pros from amateurs.' },
  { icon: Zap, title: 'Automation Systems', desc: 'Build automated fulfillment, email, and customer service pipelines.' },
  { icon: Globe, title: 'Global Sourcing', desc: 'Source products from China, Turkey, and local suppliers at maximum margins.' },
  { icon: Users, title: 'Team Building', desc: 'Hire, manage, and scale a remote team to run your e-commerce operations.' },
];

export default function FeaturesSection() {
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
    <section id="features" className="relative py-32 bg-obsidian" ref={ref}>
      <div className="pulse-line-h top-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="section-fade-in text-center mb-16">
          <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-4">// What You'll Master</p>
          <h2 className="text-4xl md:text-5xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Everything You Need to<br />Dominate E-Commerce
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-xl overflow-hidden border border-white/5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="section-fade-in bg-obsidian p-6 md:p-8 group hover:bg-surface-noir transition-all duration-300 cursor-default"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-10 h-10 rounded bg-kinetic-red/10 border border-kinetic-red/20 flex items-center justify-center mb-4 group-hover:bg-kinetic-red/20 group-hover:border-kinetic-red/40 transition-all">
                  <Icon size={18} className="text-kinetic-red" />
                </div>
                <h3 className="text-data-white font-bold text-sm mb-2 leading-tight">{f.title}</h3>
                <p className="text-system-gray text-xs leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pulse-line-h bottom-0" />
    </section>
  );
}