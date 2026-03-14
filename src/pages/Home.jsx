import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';

/* ─── Count-up stat widget ─── */
const Stat = ({ value, suffix, label, delay = 0 }) => {
  const [ref, inView] = useInView();
  const count = useCountUp(value, 2200, inView);
  return (
    <div ref={ref} className="text-center" style={{ transitionDelay: `${delay}ms` }}>
      <div className="stat-num mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm font-medium text-gray-500 tracking-wide uppercase">{label}</div>
    </div>
  );
};

const news = [
  {
    date: 'May 15, 2025',
    title: 'UNGDF Launches $120M Resilience Fund for Climate-Vulnerable Nations',
    excerpt: 'A landmark financing facility to support climate adaptation across 20 developing countries.',
    tag: 'Finance',
    slug: 'blended-finance-success',
  },
  {
    date: 'April 8, 2025',
    title: 'Expanding Digital Access: UNGDF Partners with ITU on Connectivity Initiative',
    excerpt: 'Bridging the digital divide in landlocked developing nations with ITU.',
    tag: 'Technology',
    slug: 'landlocked-countries-initiative',
  },
  {
    date: 'November 30, 2024',
    title: 'UNGDF and African Development Bank Sign MOU for Sub-Saharan Programs',
    excerpt: 'A strategic partnership to co-finance sustainable development across Sub-Saharan Africa.',
    tag: 'Partnership',
    slug: 'technology-for-good',
  },
];

const programs = [
  {
    icon: '🌍',
    title: 'Climate & Resilience Finance',
    desc: 'Mobilizing climate-focused capital to protect vulnerable communities from environmental and economic shocks.',
  },
  {
    icon: '👩‍💼',
    title: 'Inclusive Economic Growth',
    desc: 'Expanding access to markets, finance, and opportunity for women, youth, and marginalized communities.',
  },
  {
    icon: '⚡',
    title: 'Digital Development & Innovation',
    desc: 'Supporting digital transformation and innovation ecosystems that drive economic opportunity in emerging markets.',
  },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001426 0%, #00336b 60%, #0052a3 100%)' }}
      >
        {/* Floating shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="float-1 absolute rounded-full opacity-10"
            style={{
              width: '600px', height: '600px',
              background: 'radial-gradient(circle, #4A90E2, transparent)',
              top: '-150px', right: '-100px',
            }}
          />
          <div
            className="float-2 absolute rounded-full opacity-8"
            style={{
              width: '400px', height: '400px',
              background: 'radial-gradient(circle, #0072CE, transparent)',
              bottom: '-80px', left: '-80px',
            }}
          />
          <div
            className="float-3 absolute rounded-full opacity-6"
            style={{
              width: '280px', height: '280px',
              background: 'radial-gradient(circle, #4A90E2, transparent)',
              top: '40%', left: '20%',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="hero-animate-1">
            <span
              className="pill text-white/70 border border-white/20 mb-8 inline-block"
              style={{ background: 'rgba(255,255,255,0.08)' }}
            >
              United Nations Global Development Fund
            </span>
          </div>

          <h1
            className="hero-animate-2 font-black leading-none mb-6"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)' }}
          >
            Building{' '}
            <span style={{ color: '#4A90E2' }}>Resilient</span>
            <br />
            Futures Worldwide
          </h1>

          <p className="hero-animate-3 text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Connecting governments, communities, and international partners to drive
            lasting prosperity in the world's most vulnerable regions.
          </p>

          <div className="hero-animate-4 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105 hover:shadow-xl"
              style={{ background: '#0072CE', color: 'white' }}
            >
              Explore Our Work <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/grants"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base border-2 border-white/40 text-white hover:bg-white hover:text-[#0052a3] transition-all hover:scale-105"
            >
              Apply for Funding
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-cue text-white/40 flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* ═══════════════════════════════════════
          IMPACT NUMBERS
      ═══════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">Global Impact</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Numbers That Matter</h2>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <Stat value={50}  suffix="+"  label="Countries Served"      delay={0}   />
            <Stat value={10000} suffix="+" label="Beneficiaries Reached" delay={100} />
            <Stat value={90}  suffix="M+" label="Funding Mobilized (USD)" delay={200} />
            <Stat value={25}  suffix="+"  label="UN Partnerships"        delay={300} />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          WHAT WE DO
      ═══════════════════════════════════════ */}
      <section className="py-24" style={{ background: '#f0f7ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="max-w-2xl mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">Core Programs</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-4">What We Do</h2>
            <p className="text-gray-500 text-lg">
              Three focus areas engineered for maximum, lasting impact in fragile and developing economies.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((p, i) => (
              <Reveal key={i} delay={i * 120} className="card-lift bg-white rounded-2xl overflow-hidden shadow-sm">
                <div className="h-2" style={{ background: '#0072CE' }} />
                <div className="p-8">
                  <div className="text-4xl mb-5">{p.icon}</div>
                  <h3 className="text-xl font-black text-gray-900 mb-3">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{p.desc}</p>
                  <Link
                    to="/programs"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#0072CE] hover:gap-2 transition-all"
                  >
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          MISSION STATEMENT BAND
      ═══════════════════════════════════════ */}
      <section
        className="py-28 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #003d8a 0%, #0072CE 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <p
              className="font-black leading-tight"
              style={{ fontSize: 'clamp(1.6rem, 4vw, 3rem)' }}
            >
              "We bridge the gap between{' '}
              <span style={{ color: '#9DC3F0' }}>emergency response</span> and{' '}
              <span style={{ color: '#9DC3F0' }}>lasting economic development</span>."
            </p>
            <p className="text-white/55 mt-6 text-lg">
              — Founded 1998 · The Hague, Netherlands
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          LATEST FROM THE FIELD
      ═══════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">News & Updates</span>
              <h2 className="text-4xl font-black text-gray-900 mt-2">From the Field</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, i) => (
              <Reveal key={i} delay={i * 120}>
                <article className="group h-full flex flex-col border border-gray-100 rounded-2xl overflow-hidden hover:border-[#0072CE]/30 hover:shadow-lg transition-all duration-300">
                  <div
                    className="h-1.5"
                    style={{ background: i === 0 ? '#0072CE' : i === 1 ? '#4A90E2' : '#005A9F' }}
                  />
                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="pill text-white text-[10px]"
                        style={{ background: '#0072CE' }}
                      >
                        {item.tag}
                      </span>
                      <span className="text-xs text-gray-400">{item.date}</span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-3 leading-snug group-hover:text-[#0072CE] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 flex-1 leading-relaxed mb-5">{item.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-[#0072CE]/50 cursor-default select-none">
                      Read more <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CALL TO ACTION
      ═══════════════════════════════════════ */}
      <section className="py-24" style={{ background: '#f0f7ff' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-4xl font-black text-gray-900 mb-5">
              Ready to Create Impact?
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              Whether you're seeking funding, looking to partner, or ready to join our team —
              let's build something that lasts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/grants"
                className="px-8 py-4 rounded-full font-bold text-white hover:scale-105 transition-all hover:shadow-xl"
                style={{ background: '#0072CE' }}
              >
                Apply for Grants
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 rounded-full font-bold border-2 border-[#0072CE] text-[#0072CE] hover:bg-[#0072CE] hover:text-white transition-all"
              >
                Partner With Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
