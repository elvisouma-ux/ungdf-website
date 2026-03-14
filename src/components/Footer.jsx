import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

const partners = [
  'UNHCR', 'UNICEF', 'UNDP', 'WFP', 'OCHA', 'UNFPA', 'FAO', 'UNESCO', 'WHO', 'CAF',
  'UNHCR', 'UNICEF', 'UNDP', 'WFP', 'OCHA', 'UNFPA', 'FAO', 'UNESCO', 'WHO', 'CAF',
];

const Footer = () => {
  return (
    <footer style={{ background: '#001426' }} className="text-white">
      {/* Partner marquee strip */}
      <div className="border-b border-white/10 py-4 overflow-hidden">
        <div className="marquee-track">
          {partners.map((p, i) => (
            <span key={i} className="mx-10 text-sm font-semibold tracking-widest text-white/35 uppercase">
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-white text-lg"
                style={{ background: '#0072CE' }}
              >
                U
              </div>
              <div>
                <div className="font-black text-xl tracking-tight">UNGDF</div>
                <div className="text-xs text-white/40 tracking-wider">UN Global Development Fund</div>
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs mb-6">
              Mobilizing global resources, expertise, and partnerships to drive sustainable
              economic development in the world's most vulnerable communities.
            </p>
            <div className="flex gap-4">
              {['Fb', 'Tw', 'Li'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-xs text-white/50 hover:border-white/50 hover:text-white transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-white/40 uppercase mb-5">Navigate</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Our Work', to: '/programs' },
                { label: 'Impact & Funding', to: '/grants' },
                { label: 'Careers', to: '/careers' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/55 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-white/40 uppercase mb-5">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#4A90E2] mt-0.5 flex-shrink-0" />
                <div className="text-sm text-white/55 leading-relaxed">
                  Lange Voorhout 7<br />
                  2514 EA The Hague, Netherlands
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#4A90E2] flex-shrink-0" />
                <a href="mailto:info@ungdf.org" className="text-sm text-white/55 hover:text-white transition-colors">
                  info@ungdf.org
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#4A90E2] flex-shrink-0" />
                <span className="text-sm text-white/55">+31 70 XXX XXXX</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © 2025 UNGDF — United Nations Global Development Fund. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Non-Governmental Organization · The Hague, Netherlands
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
