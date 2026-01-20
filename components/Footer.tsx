
import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <Droplets className="w-8 h-8 text-sky-400" />
              <span className="text-2xl font-bold text-white tracking-tight">
                Lazy Dayz <span className="text-sky-400">Pool Care</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Premium residential and commercial pool maintenance across the Sunshine Coast. We take the work out of owning a pool so you can focus on the fun.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-sky-400 transition-colors">Home & About</Link></li>
              <li><Link to="/services" className="hover:text-sky-400 transition-colors">Services & Pricing</Link></li>
              <li><Link to="/contact" className="hover:text-sky-400 transition-colors">Get a Quote</Link></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Reviews</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li>Regular Cleaning</li>
              <li>Chemical Balancing</li>
              <li>Equipment Repair</li>
              <li>Green Pool Recovery</li>
              <li>Filter Sand Replacement</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-sky-400 shrink-0 mt-1" />
              <span>0466308142</span>
            </div>
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-sky-400 shrink-0 mt-1" />
              <span className="break-all">Ldpoolcare@gmail.com</span>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-1" />
              <span>Sunshine Coast</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm">
          <p>© 2024 Lazy Dayz Pool Care.</p>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
