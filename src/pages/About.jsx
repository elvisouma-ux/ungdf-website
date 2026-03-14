import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const values = [
  { emoji: '🌐', title: 'Global Perspective', desc: 'Our work spans continents and cultures, bringing international best practices to local contexts while respecting community needs.' },
  { emoji: '🎯', title: 'Results-Driven', desc: 'Every initiative is designed with clear impact metrics and sustainable outcomes that create lasting change in communities worldwide.' },
  { emoji: '🤝', title: 'Partnership Excellence', desc: 'We collaborate closely with UN agencies, governments, and local organizations to maximize impact at every level.' },
  { emoji: '💡', title: 'Innovation Leadership', desc: 'We pioneer new approaches to development financing, including blended finance mechanisms and technology-driven solutions.' },
  { emoji: '❤️', title: 'Humanitarian Focus', desc: 'We prioritize crisis-affected and vulnerable communities, ensuring our programs address real challenges with compassion and urgency.' },
  { emoji: '♻️', title: 'Sustainable Impact', desc: 'We build enterprises that thrive independently, creating jobs and economic opportunities that last beyond our intervention.' },
];

const timeline = [
  { year: '1998', label: 'Founded in The Hague', desc: 'UNGDF established in The Hague, Netherlands as a specialized multilateral fund bridging humanitarian response and long-term economic development.' },
  { year: '2003', label: 'First UN Partnerships', desc: 'Formalized strategic partnerships with UNHCR, UNICEF, and UNDP, establishing UNGDF as a trusted bridge between crisis response and development finance.' },
  { year: '2011', label: 'Blended Finance Pioneer', desc: 'Launched our first blended finance mechanisms, combining public and private capital to scale development programs beyond traditional grant funding.' },
  { year: '2018', label: '30 Countries Milestone', desc: 'Operations expanded to 30+ countries, deploying programs across Sub-Saharan Africa, Southeast Asia, and Latin America.' },
  { year: '2022', label: '$90M Partnership', desc: 'Landmark $90M blended finance partnership with CAF, UNDP, and UNFPA across Latin America and the Caribbean — our largest single initiative.' },
  { year: '2025', label: '50+ Countries', desc: 'Reached over 10,000 beneficiaries across 50+ countries with $90M+ in funding mobilized through 25+ active UN and development bank partnerships.' },
];

const leadership = [
  { name: 'Dr. Sarah Mitchell', role: 'Executive Director', bio: 'Former World Bank Senior Economist with 18+ years designing large-scale development financing strategies across fragile and emerging economies worldwide.', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'Thomas Bergmann', role: 'Global Partnerships Lead', bio: 'Veteran multilateral diplomat with 20+ years building cross-sector alliances between governments, UN bodies, and international financial institutions.', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Dr. Claire Rousseau', role: 'Head of Programs', bio: 'Development policy expert specializing in post-crisis reconstruction and blended finance, with a track record spanning 30+ countries in fragile contexts.', img: 'https://randomuser.me/api/portraits/women/68.jpg' },
];

const About = () => {
  return (
    <div className="min-h-screen">
      {/* ─── Hero ─── */}
      <section
        className="relative pt-36 pb-24 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001426 0%, #003d8a 60%, #0052a3 100%)' }}
      >
        {/* Background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="float-1 absolute rounded-full opacity-10"
            style={{ width: '500px', height: '500px', background: 'radial-gradient(circle, #4A90E2, transparent)', top: '-120px', right: '-80px' }}
          />
          <div
            className="float-2 absolute rounded-full opacity-8"
            style={{ width: '320px', height: '320px', background: 'radial-gradient(circle, #0072CE, transparent)', bottom: '-60px', left: '-60px' }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — headline */}
            <Reveal>
              <span className="text-xs font-bold tracking-widest text-white/40 uppercase">Est. 1998 · The Hague</span>
              <h1
                className="font-black leading-none mt-4 mb-6"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
              >
                Who<br />
                <span style={{ color: '#4A90E2' }}>We</span><br />
                Are
              </h1>
              <div className="w-14 h-1.5 rounded-full mb-6" style={{ background: '#4A90E2' }} />
              <p className="text-white/60 text-lg leading-relaxed max-w-md">
                A multilateral development fund dedicated to transforming vulnerability into lasting economic resilience across the globe.
              </p>
            </Reveal>

            {/* Right — mission card */}
            <Reveal delay={150}>
              <div
                className="rounded-3xl p-8 md:p-10"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}
              >
                <p className="text-xs font-bold tracking-widest text-white/40 uppercase mb-5">Our Mission</p>
                <p className="text-white text-lg leading-relaxed mb-6">
                  UNGDF mobilizes global resources, expertise, and partnerships to drive sustainable
                  economic development in the world's most vulnerable communities — serving as the
                  bridge between humanitarian response and lasting prosperity.
                </p>
                <p className="text-white/55 text-sm leading-relaxed">
                  Our approach integrates financial innovation with deep community engagement,
                  delivering immediate impact while building long-term institutional capacity.
                </p>
                <div className="mt-8 flex gap-6">
                  <div>
                    <div className="text-2xl font-black text-white">50+</div>
                    <div className="text-xs text-white/40 uppercase tracking-wide mt-0.5">Countries</div>
                  </div>
                  <div className="w-px bg-white/15" />
                  <div>
                    <div className="text-2xl font-black text-white">$90M+</div>
                    <div className="text-xs text-white/40 uppercase tracking-wide mt-0.5">Mobilized</div>
                  </div>
                  <div className="w-px bg-white/15" />
                  <div>
                    <div className="text-2xl font-black text-white">27yrs</div>
                    <div className="text-xs text-white/40 uppercase tracking-wide mt-0.5">Experience</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Mission / Vision Cards ─── */}
      <section className="py-20" style={{ background: '#f0f7ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal delay={0}>
              <div className="bg-white rounded-2xl p-10 shadow-sm h-full">
                <div className="text-3xl mb-4">🎯</div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-500 leading-relaxed">
                  To mobilize global resources, expertise, and partnerships that drive sustainable
                  economic development in the world's most vulnerable communities — serving as the
                  bridge between humanitarian response and lasting prosperity.
                </p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div
                className="rounded-2xl p-10 text-white h-full"
                style={{ background: 'linear-gradient(135deg, #0072CE, #4A90E2)' }}
              >
                <div className="text-3xl mb-4">🌅</div>
                <h3 className="text-2xl font-black mb-4">Our Vision</h3>
                <p className="text-white/80 leading-relaxed">
                  A world where every community, regardless of geography or circumstance, has access
                  to the financing, partnerships, and expertise needed to build thriving,
                  self-sustaining economies.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Timeline / Our Story ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">How We Got Here</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Our Story</h2>
          </Reveal>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-5 top-0 bottom-0 w-0.5 hidden sm:block"
              style={{ background: 'linear-gradient(to bottom, #0072CE, #4A90E2 80%, transparent)' }}
            />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <Reveal key={i} delay={i * 100} className="timeline-item pl-12 sm:pl-16">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-black text-white"
                      style={{ background: '#0072CE' }}
                    >
                      {item.year}
                    </span>
                    <h3 className="text-lg font-black text-gray-900">{item.label}</h3>
                  </div>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Prose continuation */}
          <Reveal className="mt-16 max-w-3xl mx-auto text-center">
            <p className="text-gray-500 leading-relaxed text-lg">
              Since our founding in <strong className="text-gray-700">1998</strong>, UNGDF has grown from a small Hague-based initiative into a globally recognized multilateral development fund. Our partnerships now include UNHCR, UNICEF, UNDP, UNFPA, the Development Bank of Latin America and the Caribbean (CAF), and dozens of national governments. Over 27 years, our approach to blended finance has mobilized over{' '}
              <strong className="text-gray-700">$90 million</strong> in funding, supporting
              thousands of beneficiaries across more than{' '}
              <strong className="text-gray-700">50 countries</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Values ─── */}
      <section className="py-24" style={{ background: '#f0f7ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">What Drives Us</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Our Values</h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <Reveal key={i} delay={i * 80} className="card-lift bg-white rounded-2xl p-8">
                <div className="text-3xl mb-4">{v.emoji}</div>
                <h3 className="text-lg font-black text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Leadership ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">The People Behind the Work</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Leadership Team</h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((person, i) => (
              <Reveal key={i} delay={i * 80} className="card-lift group overflow-hidden rounded-2xl bg-white border border-gray-100">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={person.img}
                    alt={person.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-black text-base leading-tight">{person.name}</p>
                    <p className="text-[#9DC3F0] text-xs font-medium mt-0.5">{person.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-500 leading-relaxed">{person.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Geneva HQ ─── */}
      <section
        className="py-20 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #001426, #003d8a)' }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <Reveal>
            <div className="text-4xl mb-6">🇳🇱</div>
            <h2 className="text-3xl font-black mb-4">Headquartered in The Hague</h2>
            <p className="text-white/60 leading-relaxed mb-6">
              Our location in The Hague positions us at the heart of international law and diplomacy —
              close to the International Court of Justice, the Peace Palace, and dozens of
              intergovernmental organizations and diplomatic missions.
            </p>
            <p className="text-white/40 text-sm">Lange Voorhout 7 · 2514 EA The Hague, Netherlands</p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm transition-all hover:scale-105"
                style={{ background: '#0072CE', color: 'white' }}
              >
                Visit Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default About;
