import { Play, ArrowRight } from 'lucide-react';

const dataStreamItems = [
  'ROAS: 847%', 'CLV: ₦240K', 'CAC: ₦1,200', 'AOV: ₦18,500', 'CTR: 4.7%',
  'ROAS: 612%', 'CVR: 3.2%', 'LTV: ₦190K', 'CPM: ₦450', 'ARPU: ₦32K',
  'ROAS: 920%', 'CLV: ₦310K', 'CAC: ₦980', 'CTR: 5.1%', 'CVR: 4.8%',
];

export default function HeroSection() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-obsidian">
      {/* Chromatic glow bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(122,29,21,0.4)_0%,transparent_70%)]" />
      </div>

      {/* Pulse lines */}
      <div className="pulse-line-v left-[8%] hidden lg:block" />
      <div className="pulse-line-v right-[8%] hidden lg:block" />

      {/* Data stream */}
      <div className="absolute top-24 left-0 right-0 overflow-hidden opacity-5 pointer-events-none">
        <div className="data-stream flex gap-12 text-xs mono text-data-white">
          {[...dataStreamItems, ...dataStreamItems].map((item, i) => (
            <span key={i} className="shrink-0">{item}</span>
          ))}
        </div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center pt-24 pb-12">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-system-gray mb-8 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-kinetic-red animate-pulse" />
          <span className="uppercase tracking-widest font-mono">AI-Powered Learning Platform</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-data-white leading-[1.0] tracking-tight mb-6" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          BECOME AN{' '}
          <span className="relative inline-block">
            <span className="relative z-10 text-kinetic-red">AI-POWERED</span>
            <span className="absolute inset-0 blur-2xl bg-kinetic-red/20 rounded-full -z-0" />
          </span>
          <br />
          E-COMMERCE MANAGER
        </h1>

        {/* Subheading */}
        <p className="text-system-gray text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          Learn to build, run, and scale profitable online stores using AI tools and proven e-commerce strategies — even if you're starting from zero.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollTo('pricing')}
            className="btn-red px-8 py-4 rounded text-base font-bold flex items-center gap-2 animate-glow-pulse"
          >
            Start Now <ArrowRight size={16} />
          </button>
          <button
            onClick={() => scrollTo('curriculum')}
            className="flex items-center gap-2 px-8 py-4 rounded border border-white/10 text-data-white text-base font-medium hover:border-white/30 hover:bg-white/5 transition-all"
          >
            <Play size={14} fill="currentColor" /> View Curriculum
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-lg overflow-hidden">
          {[
            { num: '635+', label: 'Students Enrolled' },
            { num: '98%', label: 'Completion Rate' },
            { num: '5+', label: 'Modules' },
            { num: '24/7', label: 'Lifetime Access' },
          ].map((stat) => (
            <div key={stat.label} className="bg-obsidian px-6 py-5 text-center">
              <div className="text-2xl md:text-3xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{stat.num}</div>
              <div className="text-xs text-system-gray mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom data stream */}
      <div className="absolute bottom-8 left-0 right-0 overflow-hidden opacity-5 pointer-events-none">
        <div className="data-stream flex gap-12 text-xs mono text-data-white" style={{ animationDirection: 'reverse' }}>
          {[...dataStreamItems, ...dataStreamItems].map((item, i) => (
            <span key={i} className="shrink-0">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}