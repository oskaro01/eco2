import { useRef, useEffect } from 'react';
import { ShieldCheck, QrCode, Award } from 'lucide-react';

export default function CertificateSection() {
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

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Certificate mockup */}
          <div className="section-fade-in order-2 lg:order-1">
            <div
              className="relative rounded-2xl overflow-hidden border border-white/10 p-8 md:p-12"
              style={{ background: 'linear-gradient(135deg, #0F0F0F 0%, #1a0a08 100%)', boxShadow: '0 0 60px rgba(255,59,45,0.1)' }}
            >
              {/* Certificate inner */}
              <div className="border border-white/10 rounded-xl p-6 md:p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-kinetic-red flex items-center justify-center rounded-sm">
                      <span className="text-white font-bold text-xs font-mono">E</span>
                    </div>
                    <span className="text-data-white font-semibold text-xs tracking-wider uppercase">Ecommerized Academy</span>
                  </div>
                  <div className="w-8 h-8 rounded bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center">
                    <Award size={14} className="text-yellow-500" />
                  </div>
                </div>

                <p className="text-system-gray text-xs uppercase tracking-widest mb-2">This certifies that</p>
                <div className="h-px bg-white/10 mb-4" />
                <p className="text-2xl font-black text-data-white mb-1" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Your Name Here</p>
                <p className="text-system-gray text-xs mb-6">has successfully completed</p>
                <p className="text-kinetic-red font-bold text-lg mb-6" style={{ fontFamily: "'Inter Tight', sans-serif" }}>AI-Powered E-Commerce Manager</p>

                <div className="flex items-end justify-between">
                  <div>
                    <div className="h-px w-24 bg-white/20 mb-1" />
                    <p className="text-system-gray text-xs">Authorized Signature</p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded flex items-center justify-center">
                      <QrCode size={24} className="text-system-gray" />
                    </div>
                    <p className="text-system-gray text-xs">Verify</p>
                  </div>
                </div>
              </div>

              {/* Gold seal overlay */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-yellow-500/10 border-2 border-yellow-500/30 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center">
                  <Award size={20} className="text-yellow-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="section-fade-in order-1 lg:order-2">
            <p className="text-kinetic-red text-xs font-mono uppercase tracking-widest mb-4">// Earn Verifiable Certificate</p>
            <h2 className="text-4xl md:text-5xl font-black text-data-white mb-6" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              A Certificate That<br />Opens Doors
            </h2>
            <p className="text-system-gray text-base leading-relaxed mb-8">
              Upon completion, receive a QR-verified digital certificate that proves your skills to employers, clients, and partners — anywhere in the world.
            </p>

            <div className="space-y-4 mb-10">
              {[
                { icon: ShieldCheck, text: 'QR-code verifiable — anyone can scan and confirm authenticity' },
                { icon: Award, text: 'Recognized by top e-commerce brands and agencies across Africa' },
                { icon: QrCode, text: 'Add to LinkedIn, CV, Upwork profile with a single click' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-kinetic-red/10 border border-kinetic-red/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={14} className="text-kinetic-red" />
                    </div>
                    <p className="text-system-gray text-sm leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { num: '635+', label: 'Students' },
                { num: '98%', label: 'Completion' },
                { num: '5+', label: 'Yr Experience' },
              ].map((s) => (
                <div key={s.label} className="border border-white/5 rounded-lg p-4 text-center">
                  <div className="text-2xl font-black text-data-white" style={{ fontFamily: "'Inter Tight', sans-serif" }}>{s.num}</div>
                  <div className="text-xs text-system-gray mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pulse-line-h bottom-0" />
    </section>
  );
}