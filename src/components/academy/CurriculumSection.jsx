import { useState, useRef, useEffect } from 'react';
import { ChevronRight, Terminal } from 'lucide-react';

const modules = [
  {
    num: '01',
    title: 'E-Commerce Foundations & Mindset',
    lessons: 8,
    topics: [
      'The AI-powered e-commerce landscape in 2024',
      'Understanding business models: dropshipping, private label, wholesale',
      'Setting up your mental framework for long-term success',
      'Legal structure, business registration & tax basics',
      'Market research and niche validation methodology',
    ],
  },
  {
    num: '02',
    title: 'Store Setup & Technical Mastery',
    lessons: 12,
    topics: [
      'Shopify store setup from zero to launch-ready',
      'High-converting theme customization and UX principles',
      'Payment gateway integration and payout optimization',
      'Domain, hosting, SSL — the technical essentials',
      'Mobile-first design principles for maximum conversion',
      'App stack: The 8 essential Shopify apps for scale',
    ],
  },
  {
    num: '03',
    title: 'Product Research & Sourcing',
    lessons: 10,
    topics: [
      'Data-driven product research using spy tools',
      'Winning product criteria: The 7-point validation framework',
      'Alibaba, 1688, and local supplier negotiations',
      'Quality control, samples, and supplier scorecards',
      'Private labeling and brand building for defensibility',
      'Inventory management and demand forecasting with AI',
    ],
  },
  {
    num: '04',
    title: 'AI Tools for E-Commerce Operations',
    lessons: 14,
    topics: [
      'ChatGPT for product descriptions, ads, and email copy',
      'Midjourney and DALL-E for product mockups and creatives',
      'AI-powered customer service with ChatGPT integrations',
      'Automating order processing and fulfillment workflows',
      'AI analytics: Predicting trends before they go viral',
      'Building AI-assisted SOPs for team management',
      'The complete AI stack: Tools, prompts, and workflows',
    ],
  },
  {
    num: '05',
    title: 'Paid Advertising & Traffic Mastery',
    lessons: 16,
    topics: [
      'Meta Ads: Campaign structure, creative strategy, scaling',
      'TikTok Ads: Viral content creation and paid amplification',
      'Google Shopping: Product feeds, smart campaigns, ROAS',
      'Retargeting architecture and customer journey mapping',
      'Creative testing frameworks: The scientific approach',
      'Budget allocation and profitable scaling strategies',
      'Attribution modeling and understanding your real ROAS',
    ],
  },
  {
    num: '06',
    title: 'Customer Retention & LTV Optimization',
    lessons: 9,
    topics: [
      'Email marketing: Klaviyo flows, sequences, campaigns',
      'SMS marketing and WhatsApp automation',
      'Loyalty programs and referral system architecture',
      'Post-purchase experience and repeat purchase funnels',
      'Calculating and optimizing Customer Lifetime Value (CLV)',
    ],
  },
  {
    num: '07',
    title: 'Scaling, Hiring & Systems',
    lessons: 11,
    topics: [
      'Building standard operating procedures (SOPs) with AI',
      'Hiring and managing a remote team on Upwork and Fiverr',
      'Financial modeling: Unit economics, P&L, cash flow',
      'Scaling from ₦100k/month to ₦1M+/month playbook',
      'Exit strategies: Selling your e-commerce business',
    ],
  },
];

export default function CurriculumSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.05 }
    );
    const children = ref.current?.querySelectorAll('.section-fade-in');
    children?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const totalLessons = modules.reduce((a, m) => a + m.lessons, 0);

  return (
    <section id="curriculum" className="relative py-32 bg-surface-noir" ref={ref}>
      <div className="pulse-line-h top-0" />

      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="section-fade-in text-center mb-6">
          <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-4">// Course Curriculum</p>
          <h2 className="text-4xl md:text-5xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            The Complete Learning Path
          </h2>
        </div>

        <div className="section-fade-in flex gap-8 justify-center mb-16 text-center">
          <div>
            <span className="text-2xl font-black text-data-white">{modules.length}</span>
            <p className="text-xs text-system-gray mt-0.5">Modules</p>
          </div>
          <div className="w-px bg-white/10" />
          <div>
            <span className="text-2xl font-black text-data-white">{totalLessons}+</span>
            <p className="text-xs text-system-gray mt-0.5">Lessons</p>
          </div>
          <div className="w-px bg-white/10" />
          <div>
            <span className="text-2xl font-black text-data-white">Lifetime</span>
            <p className="text-xs text-system-gray mt-0.5">Access</p>
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-2">
          {modules.map((mod, i) => (
            <div
              key={i}
              className="section-fade-in border border-white/5 rounded-lg overflow-hidden hover:border-white/10 transition-colors"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <button
                className="w-full flex items-center gap-4 px-6 py-5 text-left hover:bg-white/3 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-kinetic-red font-mono text-sm font-bold shrink-0">{mod.num}</span>
                <span className="flex-1 text-data-white font-semibold text-sm md:text-base">{mod.title}</span>
                <span className="text-system-gray text-xs font-mono shrink-0">{mod.lessons} lessons</span>
                <ChevronRight
                  size={14}
                  className={`text-system-gray transition-transform duration-300 shrink-0 ${openIndex === i ? 'rotate-90' : ''}`}
                />
              </button>

              {openIndex === i && (
                <div className="px-6 pb-6 bg-gradient-to-b from-white/3 to-transparent">
                  <div className="flex items-center gap-2 mb-4 pt-2 border-t border-white/5">
                    <Terminal size={12} className="text-kinetic-red" />
                    <span className="text-kinetic-red text-xs font-mono">Topics covered</span>
                  </div>
                  <ul className="space-y-2.5">
                    {mod.topics.map((topic, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="text-kinetic-red font-mono text-xs mt-0.5 shrink-0">→</span>
                        <span className="text-system-gray text-sm leading-relaxed">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="pulse-line-h bottom-0" />
    </section>
  );
}