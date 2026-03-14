import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';

const inquiryTypes = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'partnership', label: 'Partnership Opportunities' },
  { value: 'grants', label: 'Grant Applications' },
  { value: 'media', label: 'Media & Press' },
  { value: 'careers', label: 'Career Opportunities' },
];

const faqs = [
  {
    q: 'How can I apply for UNGDF grants?',
    a: 'Grant applications are processed through our online portal. Visit our Grants & Impact page to learn about eligibility criteria and application procedures for each grant category.',
  },
  {
    q: 'What types of partnerships does UNGDF seek?',
    a: 'We partner with UN agencies, development banks, governments, NGOs, and private sector organizations that share our commitment to sustainable enterprise development in crisis-affected and vulnerable communities.',
  },
  {
    q: 'Does UNGDF operate in all countries?',
    a: 'UNGDF currently operates in 50+ countries, primarily focusing on crisis-affected and vulnerable communities. Geographic focus is determined by partnership opportunities and community needs.',
  },
  {
    q: 'How long does the application review take?',
    a: 'Initial reviews typically take 2–3 weeks. The complete process, including due diligence and approval, can take 6–12 weeks depending on the complexity and size of the initiative.',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', organization: '', inquiryType: 'general', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
    setFormData({ name: '', email: '', organization: '', inquiryType: 'general', message: '' });
  };

  return (
    <div className="min-h-screen">
      {/* ─── Hero ─── */}
      <section
        className="pt-32 pb-20 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #001426 0%, #003d8a 100%)' }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <span className="text-xs font-bold tracking-widest text-white/40 uppercase">Get In Touch</span>
            <h1 className="text-5xl md:text-6xl font-black mt-3 mb-5">
              Let's Build<br />Together
            </h1>
            <p className="text-white/60 text-lg">
              Whether you're seeking funding, exploring a partnership, or just want to learn more —
              our team is ready to listen.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Contact + Form ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Left — Contact Info (2/5) */}
            <div className="lg:col-span-2 space-y-8">
              <Reveal>
                <h2 className="text-2xl font-black text-gray-900 mb-6">Reach Us</h2>

                {/* Info cards */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#EBF5FF' }}>
                      <MapPin className="w-5 h-5" style={{ color: '#0072CE' }} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm mb-1">The Hague Headquarters</p>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        Lange Voorhout 7<br />
                        2514 EA The Hague<br />
                        Netherlands
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#EBF5FF' }}>
                      <Mail className="w-5 h-5" style={{ color: '#0072CE' }} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm mb-1">Email</p>
                      <a href="mailto:info@ungdf.org" className="text-sm hover:underline" style={{ color: '#0072CE' }}>
                        info@ungdf.org
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#EBF5FF' }}>
                      <Clock className="w-5 h-5" style={{ color: '#0072CE' }} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm mb-1">Office Hours</p>
                      <p className="text-gray-500 text-sm">Mon–Fri: 9:00 AM – 6:00 PM CET</p>
                      <p className="text-gray-500 text-sm">Sat: 10:00 AM – 1:00 PM CET</p>
                    </div>
                  </div>
                </div>

                {/* Specialist contacts */}
                <div
                  className="rounded-2xl p-6 text-white"
                  style={{ background: 'linear-gradient(135deg, #003d8a, #0072CE)' }}
                >
                  <h3 className="font-black text-sm mb-4">Specialist Contacts</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Partnerships', email: 'partnerships@ungdf.org' },
                      { label: 'Grant Applications', email: 'grants@ungdf.org' },
                      { label: 'Media & Press', email: 'media@ungdf.org' },
                    ].map((c) => (
                      <div key={c.email}>
                        <p className="text-white/50 text-xs font-bold uppercase tracking-widest">{c.label}</p>
                        <a href={`mailto:${c.email}`} className="text-sm text-white/80 hover:text-white transition-colors">
                          {c.email}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right — Form (3/5) */}
            <div className="lg:col-span-3">
              <Reveal delay={150}>
                <div className="bg-gray-50 rounded-2xl p-8 md:p-10">
                  <h2 className="text-2xl font-black text-gray-900 mb-7">Send a Message</h2>

                  {submitted && (
                    <div className="mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-medium" style={{ background: '#EBF5FF', color: '#0052a3' }}>
                      <CheckCircle className="w-5 h-5 flex-shrink-0" />
                      Thank you — we'll get back to you within 2 business days.
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Full Name *</label>
                        <input
                          type="text" name="name" required
                          value={formData.name} onChange={handleChange}
                          placeholder="Your full name"
                          className="form-field"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Email *</label>
                        <input
                          type="email" name="email" required
                          value={formData.email} onChange={handleChange}
                          placeholder="your@email.com"
                          className="form-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Organization</label>
                      <input
                        type="text" name="organization"
                        value={formData.organization} onChange={handleChange}
                        placeholder="Your organization"
                        className="form-field"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Inquiry Type *</label>
                      <select
                        name="inquiryType" required
                        value={formData.inquiryType} onChange={handleChange}
                        className="form-field"
                      >
                        {inquiryTypes.map((t) => (
                          <option key={t.value} value={t.value}>{t.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Message *</label>
                      <textarea
                        name="message" required rows={5}
                        value={formData.message} onChange={handleChange}
                        placeholder="How can we help?"
                        className="form-field resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-bold text-white text-sm hover:scale-105 transition-all"
                      style={{ background: '#0072CE' }}
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-20" style={{ background: '#f0f7ff' }}>
        <div className="max-w-3xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest text-[#0072CE] uppercase">Quick Answers</span>
            <h2 className="text-3xl font-black text-gray-900 mt-2">Frequently Asked</h2>
          </Reveal>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 80} className="bg-white rounded-2xl p-7 shadow-sm">
                <h3 className="font-black text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
