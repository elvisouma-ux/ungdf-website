import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 unseaf-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">U</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">UNSEAF</h3>
                <p className="text-gray-400 text-sm">UN Sustainable Enterprise Accelerator Fund</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Accelerating sustainable enterprises in crisis-affected and vulnerable communities 
              worldwide through strategic partnerships with UN agencies and innovative financing mechanisms.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/programs" className="text-gray-300 hover:text-white transition-colors">Programs</Link></li>
              <li><Link to="/grants" className="text-gray-300 hover:text-white transition-colors">Grants & Impact</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white transition-colors">News & Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>Chemin Camille‑Vidart 12</p>
                  <p>1209 Geneva, Switzerland</p>
                  <p>(Petit‑Saconnex)</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:info@unseaf.org" className="text-gray-300 hover:text-white transition-colors text-sm">
                  info@unseaf.org
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300 text-sm">+41 22 XXX XXXX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Partners */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <h4 className="text-lg font-semibold mb-4 text-center">Our Partners</h4>
          <div className="flex flex-wrap justify-center items-center space-x-8 opacity-60">
            <span className="text-sm text-gray-400">UNHCR</span>
            <span className="text-sm text-gray-400">UNICEF</span>
            <span className="text-sm text-gray-400">UNDP</span>
            <span className="text-sm text-gray-400">WFP</span>
            <span className="text-sm text-gray-400">OCHA</span>
            <span className="text-sm text-gray-400">UNFPA</span>
            <span className="text-sm text-gray-400">FAO</span>
            <span className="text-sm text-gray-400">UNESCO</span>
            <span className="text-sm text-gray-400">WHO</span>
            <span className="text-sm text-gray-400">CAF</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 UNSEAF - United Nations Sustainable Enterprise Accelerator Fund. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Non-Governmental Organization | Geneva, Switzerland
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

