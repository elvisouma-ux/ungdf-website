import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';

const programs = [
  {
    id: 'crisis-response',
    emoji: '🆘',
    title: 'Crisis Response & Recovery',
    tagline: 'When disaster strikes, we respond.',
    description:
      'Our Crisis Response & Recovery program bridges the gap between emergency humanitarian aid and sustainable economic recovery. We deploy enterprise support within 72 hours of crisis onset, helping communities rebuild through entrepreneurship, flexible financing, and community-based recovery planning.',
    features: [
      'Rapid Assessment & Deployment within 72 hours',
      'Emergency Business Continuity Support',
      'Crisis-Adapted Training Programs',
      'Flexible Funding for Unstable Environments',
      'Psychosocial Support integrated with business development',
      'Community-Based Recovery Planning',
    ],
    stats: { countries: '25+', people: '3,500+', funding: '$25M+' },
    partners: 'UNHCR · OCHA · WFP · UNDP',
    highlight: { label: 'Afghanistan Women Recovery', result: '500+ women entrepreneurs supported, 85% business survival at 12 months' },
  },
  {
    id: 'womens-empowerment',
    emoji: '👩‍💼',
    title: "Women's Economic Empowerment",
    tagline: 'Equal access. Lasting opportunity.',
    description:
      "Our flagship gender program goes beyond microfinance to address the full ecosystem preventing women from participating in economic life — from legal literacy to childcare support to market access. We work to transform individual economic prospects and the broader systems that sustain them.",
    features: [
      'Gender-Responsive Business Development Services',
      "Women-Only Safe Spaces for Training & Networking",
      'Childcare & Family Support Services',
      'Legal Literacy and Rights Awareness',
      'Market Access and Value Chain Integration',
      'Leadership Development and Mentorship Networks',
    ],
    stats: { countries: '30+', people: '4,200+', funding: '$18M+' },
    partners: 'UNICEF · UNFPA · UN Women',
    highlight: { label: 'Ghana Digital Skills Program', result: '800+ young women trained, 150+ tech startups launched, 60% increase in women-led tech businesses' },
  },
  {
    id: 'youth-innovation',
    emoji: '⚡',
    title: 'Youth Innovation & Technology',
    tagline: "Young people building tomorrow's economies.",
    description:
      "Young entrepreneurs in developing economies face a double challenge: limited access to technology training combined with economic systems that haven't adapted to digital opportunities. Our program delivers comprehensive technical skills, startup incubation, mentorship networks, and access to international markets and funding.",
    features: [
      'Digital Literacy and Advanced Technical Training',
      'Innovation Labs & Maker Spaces',
      'Startup Incubation and Acceleration',
      'Mentorship Networks with Global Tech Leaders',
      'Access to International Markets and Investors',
      'Intellectual Property and Legal Support',
    ],
    stats: { countries: '20+', people: '2,800+', funding: '$22M+' },
    partners: 'UNICEF · UNESCO · ITU',
    highlight: { label: 'UNICEF Venture Fund Partnership', result: '50+ tech startups supported, 500,000+ young people reached, $12M+ in follow-on funding secured' },
  },
  {
    id: 'partnership-development',
    emoji: '🌐',
    title: 'Partnership Development',
    tagline: 'No organization solves this alone.',
    description:
      'Partnership Development is the strategic backbone that enables all UNGDF programs to achieve scale and sustainability. We design genuine collaborative frameworks where each partner contributes unique strengths toward shared development objectives — beyond traditional donor-recipient relationships.',
    features: [
      'Strategic Partnership Design & Management',
      'Multi-Stakeholder Platform Development',
      'Capacity Building for Partner Organizations',
      'Joint Program Development & Implementation',
      'Knowledge Sharing & Best Practice Exchange',
      'Impact Measurement & Reporting Systems',
    ],
    stats: { countries: '50+', people: '10,000+', funding: '$90M+' },
    partners: 'UN System · Development Banks · Private Sector',
    highlight: { label: 'CAF-UNDP-UNFPA Blended Finance', result: '$90M+ mobilized across 15+ Latin American countries, new models replicated globally' },
  },
  {
    id: 'blended-finance',
    emoji: '📈',
    title: 'Blended Finance & Innovation',
    tagline: 'Combining capital types for maximum reach.',
    description:
      'We pioneer financing mechanisms that bridge the gap between grant funding and commercial capital. By strategically combining public, private, and philanthropic capital, we unlock development outcomes that no single capital type could achieve alone — creating sustainable, scalable impact.',
    features: [
      'Innovative Financial Instrument Design',
      'Risk Assessment & Mitigation Strategies',
      'Impact Investment Facilitation',
      'Guarantee and Insurance Mechanisms',
      'Results-Based Financing Programs',
      'Capital Market Development Support',
    ],
    stats: { countries: '35+', people: '6,500+', funding: '$120M+' },
    partners: 'Development Banks · Impact Investors · Foundations',
    highlight: { label: 'Uzbekistan Business Development Bank', result: '2,000+ SMEs supported, $15M+ financing facilitated, 8,000+ jobs created' },
  },
  {
    id: 'capacity-building',
    emoji: '🎓',
    title: 'Capacity Building & Training',
    tagline: 'Knowledge that outlasts our presence.',
    description:
      'Sustainable development requires improvements in human and institutional capacity, not just funding. Our approach creates comprehensive learning ecosystems at multiple levels — from individual entrepreneurs to community organizations to government institutions — ensuring capacity building creates lasting institutional change.',
    features: [
      'Comprehensive Entrepreneurship Curricula',
      'Train-the-Trainer Programs for Local Capacity',
      'Digital Learning Platforms & Resources',
      'Peer-to-Peer Learning Networks',
      'Institutional Development Support',
      'Monitoring and Evaluation Training',
    ],
    stats: { countries: '40+', people: '8,000+', funding: '$30M+' },
    partners: 'UNESCO · ILO · Local Universities',
    highlight: { label: 'Albania Youth Guarantee Program', result: '1,500+ young people trained, 400+ businesses launched, 75% employment rate post-training' },
  },
];

const Programs = () => {
  const [active, setActive] = useState(0);
  const p = programs[active];

  return (
    <div className="min-h-screen">
      {/* ─── Hero ─── */}
      <section
        className="pt-32 pb-20 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #001426 0%, #0052a3 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <span className="text-xs font-bold tracking-widest text-white/40 uppercase">Our Work</span>
            <h1 className="text-5xl md:text-6xl font-black mt-3 mb-5">Six Core Programs</h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Each program is designed to address specific challenges while working synergistically
              to deliver transformative development outcomes at global scale.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Sticky Tab Bar ─── */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto flex">
          {programs.map((prog, i) => (
            <button
              key={prog.id}
              onClick={() => setActive(i)}
              className={`tab-btn flex items-center gap-2 ${active === i ? 'active' : ''}`}
            >
              <span>{prog.emoji}</span>
              <span className="hidden md:inline">{prog.title.split(' ').slice(0, 2).join(' ')}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ─── Program Detail ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: Content */}
            <div key={active}>
              <Reveal>
                <div className="text-5xl mb-4">{p.emoji}</div>
                <p className="text-xs font-bold tracking-widest text-[#0072CE] uppercase mb-2">{p.tagline}</p>
                <h2 className="text-4xl font-black text-gray-900 mb-6">{p.title}</h2>
                <p className="text-gray-500 leading-relaxed text-lg mb-8">{p.description}</p>

                {/* Stats row */}
                <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-gray-100">
                  {[
                    { val: p.stats.countries, label: 'Countries' },
                    { val: p.stats.people, label: 'Beneficiaries' },
                    { val: p.stats.funding, label: 'Funding' },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="text-2xl font-black" style={{ color: '#0072CE' }}>{s.val}</div>
                      <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">{s.label}</div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-8">
                  Partners: <span className="text-gray-600 normal-case font-normal tracking-normal">{p.partners}</span>
                </p>

                <div className="flex gap-4">
                  <Link
                    to="/grants"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm text-white hover:scale-105 transition-all"
                    style={{ background: '#0072CE' }}
                  >
                    Apply for Support <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm border-2 border-[#0072CE] text-[#0072CE] hover:bg-[#0072CE] hover:text-white transition-all"
                  >
                    Partner With Us
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right: Visual card */}
            <div className="space-y-6" key={`right-${active}`}>
              <Reveal delay={100}>
                <div
                  className="rounded-2xl p-8 text-white"
                  style={{ background: 'linear-gradient(135deg, #0072CE, #4A90E2)' }}
                >
                  <h4 className="font-black text-lg mb-5">Key Features</h4>
                  <ul className="space-y-3">
                    {p.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/85">
                        <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/60" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="rounded-2xl p-8 bg-gray-50 border border-gray-100">
                  <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase mb-3 block">Spotlight</span>
                  <h4 className="font-black text-gray-900 text-lg mb-3">{p.highlight.label}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.highlight.result}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20" style={{ background: '#f0f7ff' }}>
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-3xl font-black text-gray-900 mb-4">Ready to Get Involved?</h2>
            <p className="text-gray-500 mb-8">
              UNGDF has programs designed for governments, development institutions, impact investors, and community organizations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/grants"
                className="px-8 py-4 rounded-full font-bold text-white hover:scale-105 transition-all"
                style={{ background: '#0072CE' }}
              >
                Explore Funding
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 rounded-full font-bold border-2 border-[#0072CE] text-[#0072CE] hover:bg-[#0072CE] hover:text-white transition-all"
              >
                Contact Our Team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Programs;
