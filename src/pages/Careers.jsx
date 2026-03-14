import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, CheckCircle, ChevronDown, ChevronUp, Mail } from 'lucide-react';
import Reveal from '@/components/Reveal';

const whyUs = [
  { emoji: '🌍', title: 'Global Development Impact', desc: 'Contribute to programs that drive sustainable economic growth across 50+ countries and 10,000+ beneficiaries.' },
  { emoji: '💡', title: 'Innovative Finance', desc: 'Work at the frontier of blended finance, impact investing, and development economics shaping the future of global aid.' },
  { emoji: '🤝', title: 'Multilateral Collaboration', desc: 'Collaborate with UN agencies, development banks, and governments at the highest levels of international development.' },
  { emoji: '📣', title: 'Policy & Advocacy', desc: 'Influence strategies that shape how nations and institutions address the most pressing global challenges.' },
  { emoji: '📊', title: 'Data-Driven Results', desc: 'Work on evidence-based programs where your contributions are measured, tracked, and celebrated through real impact metrics.' },
];

const opportunities = [
  {
    id: 'UNGDF-CFA-001',
    title: 'Climate Finance Analyst',
    location: 'Geneva, Switzerland (Hybrid)',
    contract: 'Fixed term · 2 years renewable',
    tag: 'Finance',
    purpose: 'Analyze, structure, and develop climate-focused investment and funding strategies to mobilize capital for sustainable development initiatives aligned with UNGDF\'s mandate.',
    responsibilities: [
      'Develop and manage climate finance portfolios and impact investment pipelines',
      'Conduct financial modeling, risk assessment, and due diligence on climate-linked projects',
      'Liaise with development banks, impact investors, and UN climate bodies',
      'Produce reports and briefs for donors, partners, and senior leadership',
      'Track global climate finance trends and identify emerging funding opportunities',
    ],
    eligibility: [
      "Bachelor's degree in Finance, Economics, Environmental Studies, or related field",
      'Strong analytical and quantitative skills',
      'Understanding of climate policy frameworks and sustainable finance principles',
    ],
    preferred: [
      'Experience with multilateral development banks or impact investment funds',
      'Familiarity with carbon markets, green bonds, or climate risk assessment',
      'Knowledge of COP frameworks and NDC financing mechanisms',
    ],
  },
  {
    id: 'UNGDF-DTA-002',
    title: 'Digital Transformation Advisor',
    location: 'Remote / Regional Hubs',
    contract: 'Fixed term · 18 months',
    tag: 'Technology',
    purpose: 'Lead the integration of digital tools, platforms, and innovation strategies across UNGDF programs and partner organizations to enhance efficiency and impact delivery.',
    responsibilities: [
      'Assess digital maturity of partner organizations and design transformation roadmaps',
      'Identify and deploy digital public goods, open-source tools, and data systems',
      'Train and support partner teams in adopting new digital workflows',
      'Develop digital monitoring and evaluation frameworks for program impact',
      'Collaborate with tech innovators and UN digital agencies on joint initiatives',
    ],
    eligibility: [
      'Degree in Information Technology, Computer Science, Digital Development, or equivalent',
      'Practical experience implementing digital solutions in development or humanitarian contexts',
      'Strong communication and stakeholder facilitation skills',
    ],
    preferred: [
      'Exposure to GovTech, FinTech, or AgriTech in emerging markets',
      'Experience with UN digital initiatives or DIAL-recommended tools',
      'Background in data privacy, digital security, or AI ethics',
    ],
  },
  {
    id: 'UNGDF-FOM-003',
    title: 'Field Operations Manager — East Africa',
    location: 'Nairobi, Kenya (Field-based)',
    contract: 'Fixed term · 2 years',
    tag: 'Operations',
    purpose: 'Oversee and coordinate on-ground development operations across UNGDF partner countries in East Africa, ensuring efficient program delivery, partnership management, and community engagement.',
    responsibilities: [
      'Manage day-to-day field operations across Kenya, Uganda, Ethiopia, and Tanzania programs',
      'Coordinate with local government bodies, UN field offices, and implementing partners',
      'Monitor program budgets, procurement, and compliance with donor requirements',
      'Lead field staff recruitment, training, and performance management',
      'Produce field-level situation reports and operational risk assessments',
    ],
    eligibility: [
      'Degree in International Development, Project Management, Public Administration, or related field',
      'Minimum 3 years of field-based development or humanitarian operations experience',
      'Strong leadership, logistics, and problem-solving capabilities',
    ],
    preferred: [
      'Prior experience working with UNDP, UNHCR, or equivalent UN field operations',
      'Familiarity with East African regional development frameworks (IGAD, EAC)',
      'Proficiency in Swahili or Amharic',
    ],
  },
  {
    id: 'UNGDF-PAS-004',
    title: 'Policy & Advocacy Specialist',
    location: 'Geneva, Switzerland or New York, USA',
    contract: 'Fixed term · renewable',
    tag: 'Policy',
    purpose: "Engage with governments, multilateral institutions, and civil society to advance development policy aligned with UNGDF's mandate, and represent the organization in high-level forums.",
    responsibilities: [
      'Monitor global development policy trends and translate them into strategic opportunities for UNGDF',
      'Draft policy briefs, position papers, and advocacy materials for senior leadership',
      'Represent UNGDF at international conferences, UN General Assembly side events, and donor meetings',
      'Build and maintain relationships with government missions, think tanks, and advocacy networks',
      "Coordinate UNGDF's engagement with the SDG review process and related frameworks",
    ],
    eligibility: [
      'Degree in International Relations, Public Policy, Law, or related field',
      'Strong writing, research, and public speaking skills',
      'Demonstrated understanding of multilateral policy processes',
    ],
    preferred: [
      'Experience working within or alongside UN agencies, government delegations, or advocacy organizations',
      'Knowledge of development finance, gender policy, or humanitarian-development nexus frameworks',
      'Fluency in French, Spanish, or Arabic in addition to English',
    ],
  },
  {
    id: 'UNGDF-DIM-005',
    title: 'Data & Impact Measurement Lead',
    location: 'Geneva, Switzerland (Hybrid)',
    contract: 'Fixed term · 2 years',
    tag: 'Data',
    purpose: "Design and implement robust frameworks to collect, analyze, and communicate program impact data across all UNGDF initiatives, ensuring evidence-based decision-making and donor accountability.",
    responsibilities: [
      "Develop UNGDF's global monitoring, evaluation, and learning (MEL) framework",
      'Design data collection tools, indicators, and impact dashboards for all programs',
      'Build capacity of field teams and partners in data collection and reporting',
      'Produce annual impact reports, donor briefs, and evidence synthesis documents',
      'Identify trends, lessons learned, and best practices from program data',
    ],
    eligibility: [
      'Degree in Statistics, Data Science, Development Studies, or related field',
      'Experience designing and managing MEL systems in development or humanitarian programs',
      'Proficiency with data tools such as SPSS, STATA, R, or Power BI',
    ],
    preferred: [
      'Experience with results-based management frameworks used by UN or bilateral donors',
      'Familiarity with adaptive management and complexity-aware evaluation approaches',
      'Knowledge of qualitative research methods and participatory evaluation techniques',
    ],
  },
];

const tagColors = {
  Finance: '#0052a3',
  Technology: '#005A9F',
  Operations: '#004d8c',
  Policy: '#003d7a',
  Data: '#0072CE',
};

const steps = [
  { n: '01', title: 'Vacancy Announced', desc: 'Roles are posted on the UNGDF website and partner platforms.' },
  { n: '02', title: 'Online Application', desc: 'Submit your CV and cover letter via email to careers@ungdf.org.' },
  { n: '03', title: 'Competency Review', desc: 'Shortlisted candidates are invited to a competency-based interview.' },
  { n: '04', title: 'Technical Assessment', desc: 'A written exercise or case study may be assigned for senior roles.' },
  { n: '05', title: 'Offer & Onboarding', desc: 'Final selection, reference checks, and contract offer.' },
];

const JobCard = ({ job }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden hover:border-[#0072CE]/30 transition-all duration-300 hover:shadow-lg">
      {/* Card header — always visible */}
      <button
        className="w-full text-left p-8 flex items-start justify-between gap-4"
        onClick={() => setOpen((o) => !o)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span
              className="pill text-white text-[10px]"
              style={{ background: tagColors[job.tag] || '#0072CE' }}
            >
              {job.tag}
            </span>
            <span className="text-xs text-gray-400 font-mono">{job.id}</span>
          </div>
          <h3 className="text-xl font-black text-gray-900 mb-2 group-hover:text-[#0072CE] transition-colors">
            {job.title}
          </h3>
          <div className="flex flex-wrap gap-5 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#0072CE' }} />
              {job.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#0072CE' }} />
              {job.contract}
            </span>
          </div>
        </div>
        <div
          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors mt-1"
          style={{ background: open ? '#0072CE' : '#f0f7ff' }}
        >
          {open
            ? <ChevronUp className="w-5 h-5 text-white" />
            : <ChevronDown className="w-5 h-5" style={{ color: '#0072CE' }} />
          }
        </div>
      </button>

      {/* Expanded content */}
      {open && (
        <div className="px-8 pb-8 border-t border-gray-100">
          <div className="pt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left — Purpose + Responsibilities */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h4 className="text-xs font-bold tracking-widest text-[#0072CE] uppercase mb-3">Role Purpose</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{job.purpose}</p>
              </div>
              <div>
                <h4 className="text-xs font-bold tracking-widest text-[#0072CE] uppercase mb-3">Key Responsibilities</h4>
                <ul className="space-y-2.5">
                  {job.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#0072CE' }} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right — Eligibility + Preferred */}
            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-bold tracking-widest text-[#0072CE] uppercase mb-3">Eligibility</h4>
                <ul className="space-y-2.5">
                  {job.eligibility.map((e, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#0072CE' }} />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl p-5" style={{ background: '#f0f7ff' }}>
                <h4 className="text-xs font-bold tracking-widest text-[#0072CE] uppercase mb-3">Preferred (not mandatory)</h4>
                <ul className="space-y-2">
                  {job.preferred.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: '#4A90E2' }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="mailto:careers@ungdf.org"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white hover:scale-105 transition-all"
                style={{ background: '#0072CE' }}
              >
                <Mail className="w-4 h-4" />
                Apply via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Careers = () => {
  return (
    <div className="min-h-screen">
      {/* ─── Hero ─── */}
      <section
        className="relative pt-32 pb-24 text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001426 0%, #003d8a 60%, #0072CE 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
          <div className="float-1 absolute rounded-full" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle, #4A90E2, transparent)', top: '-100px', right: '-50px' }} />
          <div className="float-2 absolute rounded-full" style={{ width: '300px', height: '300px', background: 'radial-gradient(circle, #0072CE, transparent)', bottom: '-50px', left: '10%' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs font-bold tracking-widest text-white/40 uppercase">Join Our Team</span>
              <h1 className="text-5xl md:text-6xl font-black mt-3 mb-6 leading-tight">
                Shape the Future<br />of Development
              </h1>
              <p className="text-white/65 text-lg leading-relaxed mb-8">
                At UNGDF, we work at the intersection of development finance, global policy, and
                on-the-ground impact. Economists, diplomats, technologists, and field operators —
                all united by one mission.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#openings"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-white hover:scale-105 transition-all"
                  style={{ color: '#0052a3' }}
                >
                  View Open Roles <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="mailto:careers@ungdf.org"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm border-2 border-white/40 text-white hover:bg-white hover:text-[#0052a3] transition-all"
                >
                  careers@ungdf.org
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats strip at bottom of hero */}
        <Reveal delay={300} className="relative max-w-7xl mx-auto px-6 mt-16">
          <div className="flex flex-wrap gap-10">
            {[
              { val: '50+', label: 'Countries' },
              { val: '27', label: 'Years Operating' },
              { val: '25+', label: 'UN Partnerships' },
              { val: '10,000+', label: 'Beneficiaries' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-black text-white">{s.val}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest font-medium mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ─── Why Work With Us ─── */}
      <section className="py-24" style={{ background: '#f0f7ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">Our Culture</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Why UNGDF?</h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <Reveal key={i} delay={i * 80} className="card-lift bg-white rounded-2xl p-8">
                <div className="text-4xl mb-5">{item.emoji}</div>
                <h3 className="text-lg font-black text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Open Positions ─── */}
      <section id="openings" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">Open Roles</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Current Opportunities</h2>
            <p className="text-gray-500 mt-3 max-w-xl">
              Click any role to expand details. Send applications to{' '}
              <a href="mailto:careers@ungdf.org" className="text-[#0072CE] font-semibold hover:underline">
                careers@ungdf.org
              </a>
            </p>
          </Reveal>

          <div className="space-y-4">
            {opportunities.map((job, i) => (
              <Reveal key={job.id} delay={i * 60}>
                <JobCard job={job} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Eligibility + Experience ─── */}
      <section className="py-24" style={{ background: '#f0f7ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">Who Can Apply</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Eligibility</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Reveal delay={0} className="bg-white rounded-2xl p-10">
              <h3 className="font-black text-xl text-gray-900 mb-5">Core Requirements</h3>
              <ul className="space-y-4">
                {[
                  "Bachelor's degree minimum in a relevant field",
                  'Diverse professional and academic backgrounds welcome',
                  'Selection based on competencies, strategic thinking, and mission alignment',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#0072CE' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <div
                className="rounded-2xl p-10 text-white"
                style={{ background: 'linear-gradient(135deg, #0072CE, #4A90E2)' }}
              >
              <h3 className="font-black text-xl mb-5">Valued Experience</h3>
              <p className="text-white/70 text-sm mb-5">
                The following strengthens applications but is <em>not required</em>:
              </p>
              <ul className="space-y-3">
                {[
                  'UN, multilateral, or international development sector experience',
                  'Research, policy analysis, or academic work in development fields',
                  'Private sector finance, technology, or consulting with development applications',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 bg-white/60" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-white/70 text-xs mt-5 font-semibold">
                We value diverse career paths and transferable skills across all roles.
              </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Recruitment Process ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">What to Expect</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">How We Recruit</h2>
            <p className="text-gray-500 mt-3">
              Transparent, merit-based, and designed to find people who drive real impact.
            </p>
          </Reveal>

          <div className="space-y-5">
            {steps.map((step, i) => (
              <Reveal key={i} delay={i * 70} className="flex items-start gap-6">
                <div className="step-node flex-shrink-0">{step.n}</div>
                <div className="flex-1 pt-2 pb-5 border-b border-gray-100">
                  <h3 className="text-lg font-black text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Fellowships + Equal Opportunity ─── */}
      <section className="py-24" style={{ background: '#f0f7ff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="bg-white rounded-2xl p-10">
              <div className="text-4xl mb-5">🎓</div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">Fellowships & Secondments</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                UNGDF periodically offers fellowship positions and secondment opportunities
                for professionals from UN agencies, development banks, and partner governments
                seeking cross-institutional experience.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                These placements provide exposure to UNGDF's financing mechanisms, partnership
                models, and global program portfolio while contributing specialized expertise to our team.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div
                className="rounded-2xl p-10 text-white"
                style={{ background: 'linear-gradient(135deg, #001426, #003d8a)' }}
              >
                <div className="text-4xl mb-5">⚖️</div>
                <h3 className="text-2xl font-black mb-4">Equal Opportunity</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  UNGDF is an equal opportunity organization. We actively seek candidates from
                  underrepresented regions, gender identities, and professional backgrounds to
                  reflect the communities and causes we serve.
                </p>
                <p className="text-white/70 text-sm leading-relaxed">
                  We are committed to building teams whose diversity of perspective, experience,
                  and expertise makes our work stronger and our impact deeper.
                </p>
              </div>
            </Reveal>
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
            <div className="text-5xl mb-6">🚀</div>
            <h2 className="text-4xl font-black mb-5">Ready to Drive Global Change?</h2>
            <p className="text-white/70 text-lg mb-10">
              Join our team and help shape the future of sustainable development finance,
              policy, and impact delivery at a global scale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:careers@ungdf.org"
                className="px-8 py-4 rounded-full font-bold bg-white hover:bg-gray-50 hover:scale-105 transition-all"
                style={{ color: '#0072CE' }}
              >
                Send Your Application
              </a>
              <Link
                to="/about"
                className="px-8 py-4 rounded-full font-bold border-2 border-white/50 text-white hover:bg-white hover:text-[#0072CE] transition-all"
              >
                Learn About UNGDF
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Careers;
