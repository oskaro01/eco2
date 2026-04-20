import { useState, useRef, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

const faqs = [
  {
    q: 'Do I need prior experience to take this course?',
    a: 'No prior experience is required. The course is designed to take you from complete beginner to fully operational e-commerce manager. We start with fundamentals and progressively build to advanced strategies.',
  },
  {
    q: 'How long will it take to complete the course?',
    a: 'At a comfortable pace of 1-2 hours per day, most students complete the course in 4-6 weeks. However, you have lifetime access so you can move at whatever pace works for your schedule.',
  },
  {
    q: 'What makes this different from free YouTube tutorials?',
    a: 'Structured, sequential learning designed to build on itself. Real-world case studies from Nigerian and African markets. Community accountability. A verifiable certificate. And direct mentorship access (Premium tier). YouTube is great for individual tactics — this is a complete system.',
  },
  {
    q: 'Will this work for the Nigerian/African market specifically?',
    a: 'Absolutely. Every example, case study, and strategy is grounded in the realities of operating in Nigeria and Africa — payment processors, local suppliers, naira pricing, logistics challenges, and market-specific platforms like Jumia and Konga.',
  },
  {
    q: 'What AI tools will I learn to use?',
    a: 'ChatGPT (OpenAI), Claude, Midjourney, DALL-E, Canva AI, Zapier AI, Tidio, and a curated stack of 15+ specialized e-commerce AI tools. All tools covered have free tiers or affordable pricing for new operators.',
  },
  {
    q: 'Is the Premium plan worth it over Standard?',
    a: 'If you\'re serious about results, yes. The 1-on-1 mentorship and live Q&A sessions alone provide feedback loops that can save you months of trial and error. Most Premium students see a positive ROI on the price difference within 60 days.',
  },
  {
    q: 'Is there a money-back guarantee?',
    a: 'Yes. We offer a 7-day, no-questions-asked refund policy. If you go through the first two modules and don\'t feel the course is delivering value, simply email us and we\'ll process a full refund.',
  },
  {
    q: 'How do I access the course after payment?',
    a: 'Immediately upon payment confirmation, you\'ll receive an email with your login credentials to the student portal. You can begin learning within minutes of enrolling.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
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
    <section id="faq" className="relative py-32 bg-surface-noir" ref={ref}>
      <div className="pulse-line-h top-0" />

      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="section-fade-in text-center mb-16">
          <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-4">// Frequently Asked Questions</p>
          <h2 className="text-4xl md:text-5xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Questions Answered
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="section-fade-in border border-white/5 rounded-lg overflow-hidden hover:border-white/10 transition-colors"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <button
                className="w-full flex items-center gap-4 px-6 py-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="flex-1 text-data-white font-medium text-sm md:text-base leading-snug">{faq.q}</span>
                <ChevronRight
                  size={14}
                  className={`text-system-gray transition-transform duration-300 shrink-0 ${openIndex === i ? 'rotate-90' : ''}`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 border-t border-white/5">
                  <p className="text-system-gray text-sm leading-relaxed pt-4">{faq.a}</p>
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