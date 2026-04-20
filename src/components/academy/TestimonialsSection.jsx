import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Adaeze Okonkwo',
    handle: '@adaeze_ecom',
    role: 'Fashion Store Owner',
    text: 'I went from ₦0 to ₦480k/month in my first 90 days after completing this course. The Meta Ads module alone paid for my enrollment 10x over.',
    stars: 5,
  },
  {
    name: 'Emeka Chukwu',
    handle: '@emeka_builds',
    role: 'Dropshipper & Reseller',
    text: 'The AI tools section completely changed how I operate. I use ChatGPT for everything now — product descriptions, ad copy, SOPs. My team runs itself.',
    stars: 5,
  },
  {
    name: 'Fatima Al-Hassan',
    handle: '@fatima_trades',
    role: 'E-Commerce Manager',
    text: 'Got hired as an e-commerce manager at ₦350k/month salary 3 weeks after finishing the course. The certificate carried serious weight in my interview.',
    stars: 5,
  },
  {
    name: 'Tunde Bakare',
    handle: '@tunde.digital',
    role: 'Agency Founder',
    text: 'Best investment I\'ve made in my business education. The curriculum is dense, practical, and completely up to date. No recycled content anywhere.',
    stars: 5,
  },
  {
    name: 'Chisom Eze',
    handle: '@chisom_wins',
    role: 'Student → Store Owner',
    text: 'Started the course with no business experience. Now I have a Shopify store doing ₦200k monthly revenue. The community support is unmatched.',
    stars: 5,
  },
  {
    name: 'Ibrahim Musa',
    handle: '@ibrahim_ecom',
    role: 'Product Sourcing Specialist',
    text: 'The product research module is worth 5x the price alone. I found 3 winning products in my first week using the exact framework they teach.',
    stars: 5,
  },
  {
    name: 'Blessing Ogbonna',
    handle: '@blessing.stores',
    role: 'TikTok Shop Seller',
    text: 'TikTok ads module is incredibly detailed. I scaled from ₦5k/day to ₦80k/day in ad spend profitably using the exact frameworks in Module 5.',
    stars: 5,
  },
  {
    name: 'Kelechi Obi',
    handle: '@kelechi_ceo',
    role: 'E-Commerce Consultant',
    text: 'I now charge ₦150k/client to implement exactly what I learned here. The ROI on this course is genuinely insane. Can\'t recommend it enough.',
    stars: 5,
  },
];

const MarqueeRow = ({ items, reverse = false }) => (
  <div className="overflow-hidden mb-4">
    <div
      className="flex gap-4"
      style={{
        animation: `marquee ${reverse ? '35s' : '40s'} linear infinite ${reverse ? 'reverse' : 'normal'}`,
        width: 'max-content',
      }}
    >
      {[...items, ...items].map((t, i) => (
        <div key={i} className="w-[320px] shrink-0 p-6 rounded-xl border border-white/5 bg-surface-noir">
          <div className="flex gap-0.5 mb-3">
            {Array(t.stars).fill(0).map((_, j) => (
              <Star key={j} size={12} fill="#FF3B2D" className="text-kinetic-red" />
            ))}
          </div>
          <p className="text-data-white text-sm leading-relaxed mb-4">"{t.text}"</p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-kinetic-red/20 border border-kinetic-red/30 flex items-center justify-center">
              <span className="text-kinetic-red text-xs font-bold">{t.name[0]}</span>
            </div>
            <div>
              <p className="text-data-white text-xs font-semibold">{t.name}</p>
              <p className="text-system-gray text-xs">{t.role}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function TestimonialsSection() {
  const half = Math.ceil(testimonials.length / 2);
  const row1 = testimonials.slice(0, half);
  const row2 = testimonials.slice(half);

  return (
    <section id="testimonials" className="relative py-32 bg-surface-noir overflow-hidden">
      <div className="pulse-line-h top-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="text-center">
          <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-4">// What Our Students Say</p>
          <h2 className="text-4xl md:text-5xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Real Students.<br />Real Results.
          </h2>
          <p className="text-system-gray mt-4 text-base max-w-xl mx-auto">
            Join 635+ operators who transformed their income with the Ecommerized Academy system.
          </p>
        </div>
      </div>

      <MarqueeRow items={row1} />
      <MarqueeRow items={row2} reverse />

      <div className="pulse-line-h bottom-0" />
    </section>
  );
}