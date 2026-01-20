
import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Info, HelpCircle, ArrowRight } from 'lucide-react';
import { SERVICES, PRICING_TIERS } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pt-24 bg-white overflow-hidden">
      {/* Header */}
      <section className="py-20 bg-slate-50 relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0ea5e9_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-sm font-bold text-sky-600 tracking-[0.3em] uppercase mb-4">Our Expertise</h1>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight">Everything your pool needs</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Choose between regular maintenance plans or one-off specialty services to keep your water safe and inviting.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {SERVICES.map((service) => (
              <div 
                key={service.id} 
                className="group p-8 rounded-[2rem] border border-slate-100 hover:border-sky-100 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(14,165,233,0.1)]"
              >
                <div className="bg-sky-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-sky-500 group-hover:text-white transition-colors duration-300">
                  {React.cloneElement(service.icon as React.ReactElement<any>, { className: 'w-8 h-8 transition-colors duration-300 group-hover:text-white' })}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-6">{service.description}</p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-sky-600 font-bold group-hover:gap-4 transition-all">
                  Inquire <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24 bg-sky-900 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/brushed-alum.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-sky-400 font-bold tracking-widest uppercase mb-4">Pricing Plans</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Simple, Transparent Pricing</h3>
            <p className="text-sky-100/70 max-w-2xl mx-auto text-lg">
              No hidden trip fees. No chemical surcharges. Just honest pool care starting from the prices below.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING_TIERS.map((tier) => (
              <div 
                key={tier.id} 
                className={`relative flex flex-col p-10 rounded-[2.5rem] bg-white transition-all duration-500 border-4 ${
                  tier.isPopular ? 'border-sky-400 scale-105 shadow-2xl z-10' : 'border-transparent opacity-95'
                }`}
              >
                {tier.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-sky-400 to-blue-600 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                    Most Popular Choice
                  </div>
                )}
                
                <div className="mb-10">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-extrabold text-slate-900">{tier.price}</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-2 font-medium italic">Base rate for average pools</p>
                </div>
                
                <ul className="space-y-5 mb-12 flex-grow">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="bg-sky-100 p-1 rounded-full shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-sky-600" />
                      </div>
                      <span className="text-slate-600 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/contact" 
                  className={`w-full py-5 rounded-2xl font-bold text-center text-lg transition-all shadow-xl ${
                    tier.isPopular 
                      ? 'bg-sky-500 text-white hover:bg-sky-600 shadow-sky-500/20' 
                      : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/20'
                  }`}
                >
                  Select Plan
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-16 flex items-center justify-center gap-4 bg-white/10 backdrop-blur-lg p-10 rounded-[3rem] max-w-3xl mx-auto border border-white/30 shadow-2xl">
            <Info className="w-10 h-10 text-sky-400 shrink-0" />
            <p className="text-xl md:text-2xl text-white leading-relaxed font-bold italic">
              Note: Final pricing depends on pool size, distance, and current condition. We provide a final firm quote after our initial inspection.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <HelpCircle className="w-12 h-12 text-sky-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-slate-900">Common Questions</h2>
          </div>
          
          <div className="space-y-6">
            {[
              {
                q: "What chemicals are included in your plans?",
                a: "We include basic chlorine (liquid/tablets) and acid for balancing. Specialized chemicals like algaecides or phosphate removers are billed separately, but we always notify you first."
              },
              {
                q: "Do I need to be home when you clean the pool?",
                a: "Not at all! As long as we have access to your backyard and equipment area, we can perform our service. We'll send you a digital report with photos immediately after each visit."
              },
              {
                q: "How do you handle rainy days?",
                a: "If it's just light rain, we work as scheduled. In cases of severe storms or lightning, we may delay your service by 24 hours to ensure the safety of our technicians and proper water chemistry."
              },
              {
                q: "What is your green pool recovery guarantee?",
                a: "If we can't get your pool swimmable within the timeframe we quote (usually 3-5 days), you don't pay for the chemical treatment—only the labor."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="text-lg font-bold text-slate-900 mb-3">{item.q}</h4>
                <p className="text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-sky-400 to-blue-600 p-1 rounded-[3rem] shadow-2xl shadow-sky-200">
            <div className="bg-white rounded-[2.9rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Need something else?</h2>
                <p className="text-xl text-slate-600 leading-relaxed">
                  We also offer filter sand changes, salt cell cleaning, and equipment upgrades. Just ask!
                </p>
              </div>
              <Link 
                to="/contact" 
                className="bg-sky-500 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-sky-600 transition-all shadow-xl shadow-sky-500/30 whitespace-nowrap"
              >
                Get a Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
