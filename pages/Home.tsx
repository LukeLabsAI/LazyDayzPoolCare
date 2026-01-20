
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Star, Users, Shield, Clock, Waves, Calendar, Coffee } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 scale-105 animate-[subtle-zoom_20s_infinite_alternate]" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=2000')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-sky-950/80 via-sky-900/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-sky-500/20 backdrop-blur-md border border-sky-400/30 px-4 py-2 rounded-full mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
              </span>
              <span className="text-sky-100 text-sm font-semibold tracking-wide uppercase">Now accepting new clients on the Sunshine Coast</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
              Enjoy Your Pool,<br />
              <span className="text-sky-400">Leave the Rest to Us.</span>
            </h1>
            <p className="text-xl md:text-2xl text-sky-50/90 mb-10 leading-relaxed max-w-2xl">
              Professional, reliable pool maintenance for homeowners and property managers. Crystal clear water guaranteed, every single visit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/contact" 
                className="bg-sky-500 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-sky-400 transition-all shadow-[0_0_20px_rgba(14,165,233,0.4)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] text-center"
              >
                Ask for a Quote
              </Link>
              <Link 
                to="/services" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-sky-900 transition-all text-center"
              >
                Our Services
              </Link>
            </div>
            
            <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4 text-white/80 text-sm font-medium">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-sky-400" />
                Licensed & Fully Insured
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-sky-400" />
                Trusted by Locals
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-sky-400" />
                Satisfaction Guaranteed
              </div>
            </div>
          </div>
        </div>

        {/* Waves divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
          <svg className="relative block w-[calc(100%+1.3px)] h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
          </svg>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-sky-600 tracking-[0.2em] uppercase mb-4">The Process</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900">Your path to a stress-free pool</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-12 -z-10"></div>
            
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-sky-50 rounded-2xl flex items-center justify-center mb-8 border-2 border-transparent group-hover:border-sky-200 group-hover:bg-white transition-all shadow-sm group-hover:shadow-xl group-hover:-translate-y-2">
                <Calendar className="w-10 h-10 text-sky-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">1. Book a Quote</h4>
              <p className="text-slate-500 leading-relaxed">Simply fill out our form or call. We'll provide a transparent estimate within 24 hours.</p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-sky-50 rounded-2xl flex items-center justify-center mb-8 border-2 border-transparent group-hover:border-sky-200 group-hover:bg-white transition-all shadow-sm group-hover:shadow-xl group-hover:-translate-y-2">
                <Waves className="w-10 h-10 text-sky-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">2. We Service</h4>
              <p className="text-slate-500 leading-relaxed">Our experts arrive on schedule to clean, balance, and inspect your entire pool system.</p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-sky-50 rounded-2xl flex items-center justify-center mb-8 border-2 border-transparent group-hover:border-sky-200 group-hover:bg-white transition-all shadow-sm group-hover:shadow-xl group-hover:-translate-y-2">
                <Coffee className="w-10 h-10 text-sky-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">3. Just Relax</h4>
              <p className="text-slate-500 leading-relaxed">Enjoy your crystal clear pool with peace of mind. We handle all the hard work for you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-sky-200/50 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-200/50 rounded-full blur-3xl -z-10"></div>
              <img 
                src="/images/pool-maintenance.jpg" 
                alt="Expert technician testing pool water" 
                className="rounded-[2.5rem] shadow-2xl w-full object-cover aspect-[4/5] md:aspect-auto"
              />
              <div className="absolute top-10 -right-10 bg-white p-6 rounded-2xl shadow-xl hidden md:block border border-slate-100 max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-slate-800">100% Reliability</span>
                </div>
                <p className="text-xs text-slate-500 leading-normal italic">"Lazy Dayz never misses a visit, even in the rainy season."</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="inline-block bg-sky-100 text-sky-700 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">
                Why Lazy Dayz?
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-[1.2]">
                We treat every pool like it's <span className="text-sky-600">our own vacation spot.</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Lazy Dayz Pool Care was born from a simple observation: homeowners spend too much time working on their pools and not enough time enjoying them. 
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                We aren't just "pool cleaners"—we are maintenance partners. We use the latest water testing technology and eco-friendly chemicals to ensure your family's health and your pool's longevity.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
                <div className="flex gap-4">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 self-start"><Shield className="w-6 h-6 text-sky-600" /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Insured & Bonded</h4>
                    <p className="text-sm text-slate-500">Full protection for your property and peace of mind.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 self-start"><Clock className="w-6 h-6 text-sky-600" /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">On-Time Always</h4>
                    <p className="text-sm text-slate-500">Consistent visit times you can rely on.</p>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <Link to="/contact" className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all">
                  Book a Consultation <CheckCircle className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-sky-600 tracking-[0.2em] uppercase mb-4">Reviews</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">Trusted by your neighbors</h3>
            </div>
            <div className="flex items-center gap-4 bg-sky-50 px-6 py-4 rounded-2xl border border-sky-100">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="font-bold text-slate-800">5.0/5 Rating</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review) => (
              <div key={review.id} className="group bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-yellow-400 mb-6">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <blockquote className="text-lg italic text-slate-700 leading-relaxed mb-8">
                    "{review.text}"
                  </blockquote>
                </div>
                <div className="flex items-center gap-4 border-t border-slate-50 pt-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">{review.name}</h4>
                    <p className="text-xs text-sky-600 font-bold uppercase tracking-widest">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-sky-600 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 space-y-8">
              <h2 className="text-3xl md:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight">
                Ready to reclaim your weekends?
              </h2>
              <p className="text-xl text-sky-100 max-w-2xl mx-auto">
                Join our list of happy pool owners and never worry about chemicals or cleaning again.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="bg-white text-sky-600 px-12 py-5 rounded-full font-extrabold text-xl hover:bg-sky-50 transition-all shadow-xl">
                  Get My Free Quote
                </Link>
                <a href="tel:0466308142" className="bg-sky-700/50 backdrop-blur-md text-white border border-sky-400/30 px-12 py-5 rounded-full font-extrabold text-xl hover:bg-sky-700 transition-all">
                  Call 0466308142
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes subtle-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default Home;
