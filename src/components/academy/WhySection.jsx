import { useRef, useEffect } from 'react';
import { Shield, Cpu, Clock, Award, Users, TrendingUp } from 'lucide-react';

const reasons = [
  {
    icon: Cpu,
    title: 'AI-First Curriculum',
    desc: 'Every module is built around AI tools that exist today — not theory from 2015. You graduate ready to operate.',
  },
  {
    icon: Shield,
    title: 'Proven Strategies',
    desc: 'Frameworks tested on real stores generating real revenue. No fluff, no recycled YouTube content.',
  },
  {
    icon: Users,
    title: 'Elite Community',
    desc: 'Join a network of ambitious e-commerce operators who hold each other accountable to results.',
  },
  {
    icon: Clock,
    title: 'Learn at Your Pace',
    desc: 'Lifetime access means you learn when it works for your schedule, and revisit content as your store grows.',
  },
  {
    icon: Award,
    title: 'Verifiable Certificate',
    desc: 'A QR-verified, blockchain-backed certificate of completion you can proudly share with clients and employers.',
  },
  {
    icon: TrendingUp,
    title: 'Revenue-Focused',
    desc: 'Every lesson is measured by one question: will this help you make more money? If not, it doesn\'t belong.',
  },
];

export default function WhySection() {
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
    <section className="relative py-32 bg-obsidian" ref={ref}>
      <div className="pulse-line-h top-0" />
      {/* Bg glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_100%_100%,rgba(122,29,21,0.2)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="section-fade-in text-center mb-16">
          <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-4">// Why Ecommerized Academy</p>
          <h2 className="text-4xl md:text-5xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Why Serious Operators<br />Choose Us
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                className="section-fade-in group p-8 rounded-xl border border-white/5 bg-surface-noir hover:border-kinetic-red/20 hover:bg-white/3 transition-all duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-kinetic-red/10 border border-kinetic-red/20 flex items-center justify-center mb-5 group-hover:bg-kinetic-red/20 transition-all">
                  <Icon size={20} className="text-kinetic-red" />
                </div>
                <h3 className="text-data-white font-bold text-base mb-2">{r.title}</h3>
                <p className="text-system-gray text-sm leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pulse-line-h bottom-0" />
    </section>
  );
}