import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';

const grantTypes = [
  {
    emoji: '🆘',
    title: 'Crisis Response Grants',
    amount: '$5,000 – $50,000',
    duration: '6–18 months',
    desc: 'Rapid deployment funding for entrepreneurs in crisis-affected areas.',
    criteria: ['Crisis-affected communities', 'Existing or new enterprises', 'Essential services focus', 'Community impact potential'],
  },
  {
    emoji: '👩‍💼',
    title: "Women's Empowerment Grants",
    amount: '$2,000 – $25,000',
    duration: '12–24 months',
    desc: 'Gender-focused enterprise development with comprehensive support services.',
    criteria: ['Women-led enterprises', 'Gender-inclusive businesses', 'Community-based initiatives', 'Scalable business models'],
  },
  {
    emoji: '⚡',
    title: 'Youth Innovation Grants',
    amount: '$3,000 – $30,000',
    duration: '12–36 months',
    desc: 'Technology and innovation-focused funding for young entrepreneurs.',
    criteria: ['Entrepreneurs under 35', 'Technology-based solutions', 'Social impact focus', 'Scalability potential'],
  },
  {
    emoji: '🌐',
    title: 'Partnership Development Grants',
    amount: '$10,000 – $100,000',
    duration: '18–36 months',
    desc: 'Large-scale funding for multi-stakeholder initiatives and partnerships.',
    criteria: ['Multi-partner initiatives', 'Institutional capacity building', 'System-level change', 'Sustainable financing models'],
  },
];

const stories = [
  {
    location: 'Kabul, Afghanistan',
    partner: 'UNHCR',
    funding: '$2.5M',
    title: 'Empowering Women Through Enterprise: Afghanistan Recovery Initiative',
    image: '/assets/Stories/kabul.jpg',
    results: ['500+ women entrepreneurs supported', '85% business survival at 12 months', '$800K+ in revenue generated'],
  },
  {
    location: 'Accra, Ghana',
    partner: 'UNICEF Ghana',
    funding: '$1.8M',
    title: 'Digital Innovation Hub: Ghana Youth Technology Acceleration',
    image: '/assets/Stories/Accra.webp',
    results: ['800+ people trained in digital skills', '150+ tech startups launched', '60% increase in women-led tech businesses'],
  },
  {
    location: 'Latin America & Caribbean',
    partner: 'CAF · UNDP · UNFPA',
    funding: '$90M',
    title: 'Innovative Financing for Sustainable Development: CAF-UNDP-UNFPA Partnership',
    image: '/assets/Stories/Bluehealth.jpg',
    results: ['15+ countries participating', '5,000+ enterprises supported', '$200M+ in private investment leveraged'],
  },
];

const steps = [
  { n: '01', title: 'Initial Application', desc: 'Submit your project proposal through our online portal with basic information about your enterprise and funding needs.' },
  { n: '02', title: 'Eligibility Review', desc: 'Our team reviews your application against program criteria and provides feedback within 2 weeks.' },
  { n: '03', title: 'Detailed Proposal', desc: 'If eligible, you\'ll be invited to submit a detailed business plan and impact assessment.' },
  { n: '04', title: 'Due Diligence', desc: 'We conduct thorough due diligence including site visits, reference checks, and financial analysis.' },
  { n: '05', title: 'Approval & Disbursement', desc: 'Approved projects receive funding in tranches based on milestone achievement and impact metrics.' },
];

const Grants = () => {
  return (
    <div className="min-h-screen">
      {/* ─── Hero ─── */}
      <section
        className="pt-32 pb-24 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001426 0%, #0052a3 100%)' }}
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="float-1 absolute rounded-full w-96 h-96 -top-20 -right-20" style={{ background: 'radial-gradient(circle, #4A90E2, transparent)' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <Reveal>
            <span className="text-xs font-bold tracking-widest text-white/40 uppercase">Impact & Funding</span>
            <h1 className="text-5xl md:text-6xl font-black mt-3 mb-4">$90M+ Mobilized</h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Comprehensive funding programs creating lasting economic and social impact across 50+ countries.
            </p>
          </Reveal>

          {/* Mini stats */}
          <Reveal delay={200} className="flex flex-wrap justify-center gap-10 mt-12">
            {[
              { val: '50+', label: 'Countries' },
              { val: '4', label: 'Grant Categories' },
              { val: '10,000+', label: 'Beneficiaries' },
              { val: '5', label: 'Step Process' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-black text-white">{s.val}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest font-medium">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ─── Grant Types ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">What We Fund</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Grant Programs</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {grantTypes.map((g, i) => (
              <Reveal key={i} delay={i * 100} className="card-lift rounded-2xl border border-gray-100 p-8 bg-white">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <span className="text-3xl block mb-3">{g.emoji}</span>
                    <h3 className="text-xl font-black text-gray-900">{g.title}</h3>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <div className="text-sm font-black" style={{ color: '#0072CE' }}>{g.amount}</div>
                    <div className="text-xs text-gray-400 mt-1">{g.duration}</div>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-5">{g.desc}</p>
                <div className="space-y-2">
                  {g.criteria.map((c, ci) => (
                    <div key={ci} className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#0072CE' }} />
                      {c}
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Impact Stories ─── */}
      <section className="py-24" style={{ background: '#f0f7ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">Proven Impact</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Success Stories</h2>
          </Reveal>

          <div className="space-y-8">
            {stories.map((story, i) => (
              <Reveal key={i} delay={i * 100} className="card-lift bg-white rounded-2xl overflow-hidden shadow-sm">
                <div className={`grid grid-cols-1 lg:grid-cols-2 ${i % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Image */}
                  <div
                    className={`h-64 lg:h-80 bg-gray-200 overflow-hidden relative ${i % 2 !== 0 ? 'lg:col-start-2' : ''}`}
                  >
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,20,38,0.6), transparent)' }} />
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      <span className="pill text-white text-[10px]" style={{ background: '#0072CE' }}>
                        {story.location}
                      </span>
                      <span className="pill text-white/80 text-[10px] border border-white/30" style={{ background: 'transparent' }}>
                        {story.partner}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-10 flex flex-col justify-center ${i % 2 !== 0 ? 'lg:col-start-1' : ''}`}>
                    <div className="text-3xl font-black mb-2" style={{ color: '#0072CE' }}>{story.funding}</div>
                    <h3 className="text-xl font-black text-gray-900 mb-6">{story.title}</h3>
                    <div className="space-y-3">
                      {story.results.map((r, ri) => (
                        <div key={ri} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#0072CE' }} />
                          <span className="text-gray-500 text-sm">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Application Process ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">How to Apply</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Application Process</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Our streamlined process is designed to be thorough yet efficient, typically completed in 6–12 weeks.
            </p>
          </Reveal>

          <div className="max-w-4xl mx-auto space-y-6">
            {steps.map((step, i) => (
              <Reveal key={i} delay={i * 80} className="flex gap-6 items-start">
                <div className="step-node flex-shrink-0">{step.n}</div>
                <div className="pt-2 pb-6 border-b border-gray-100 last:border-0 flex-1">
                  <h3 className="text-lg font-black text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section
        className="py-24 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #0072CE, #4A90E2)' }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <Reveal>
            <h2 className="text-4xl font-black mb-4">Ready to Apply?</h2>
            <p className="text-white/70 text-lg mb-10">
              Join hundreds of organizations partnering with UNGDF to transform communities through sustainable development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 rounded-full font-bold bg-white hover:bg-gray-50 hover:scale-105 transition-all"
                style={{ color: '#0072CE' }}
              >
                Start Your Application
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 rounded-full font-bold border-2 border-white/50 text-white hover:bg-white hover:text-[#0072CE] transition-all"
              >
                Talk to Our Team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Grants;
