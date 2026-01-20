
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, ShieldCheck, Sparkles } from 'lucide-react';

const Contact: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    poolType: 'Residential',
    pricingTier: 'Standard',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate Formspree/EmailJS submission delay
    setTimeout(() => {
      console.log('Form data sent to Ldpoolcare@gmail.com:', formData);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-16">
          
          {/* Information Column */}
          <div className="space-y-12 animate-in slide-in-from-left duration-700">
            <div>
              <div className="inline-block bg-sky-100 text-sky-700 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
                Connect With Us
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
                Let's get your pool <span className="text-sky-500">sparkling.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                Tell us a bit about your pool, and we'll prepare a tailored quote that fits your needs perfectly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="bg-sky-50 p-3 rounded-xl text-sky-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">Call Anytime</h4>
                  <p className="text-lg text-slate-600">0466308142</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="bg-sky-50 p-3 rounded-xl text-sky-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">Email Us</h4>
                  <p className="text-lg text-slate-600 break-all leading-tight">Ldpoolcare@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900">Why neighbors choose us:</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-sky-500 group-hover:text-white transition-all">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="text-slate-600 font-medium">Reports with photos after every visit</span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-sky-500 group-hover:text-white transition-all">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-slate-600 font-medium">Licensed, Insured & Background Checked</span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-sky-500 group-hover:text-white transition-all">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <span className="text-slate-600 font-medium">The most thorough clean on the Coast</span>
                </div>
              </div>
            </div>

            <div className="p-10 bg-slate-900 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-sky-500/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
              <MapPin className="w-10 h-10 text-sky-400 mb-6" />
              <h4 className="text-2xl font-bold mb-4">Service Area</h4>
              <p className="text-slate-400 leading-relaxed text-lg">
                We proudly serve the Sunshine Coast and surrounding areas. 
              </p>
              <div className="mt-8 pt-8 border-t border-slate-800 flex items-center gap-2 text-sky-400 font-bold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Available for new routes today!</span>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="relative animate-in slide-in-from-right duration-700">
            {isSubmitted ? (
              <div className="bg-white rounded-[3rem] shadow-2xl p-12 border border-sky-100 flex flex-col items-center justify-center text-center h-full min-h-[600px] animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-100 p-6 rounded-full text-green-600 mb-10 animate-bounce">
                  <CheckCircle2 className="w-full h-full" />
                </div>
                <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Quote Request Sent!</h2>
                <p className="text-slate-600 text-xl mb-10 leading-relaxed">
                  Thanks {formData.name.split(' ')[0]}! We've received your request. Our team is reviewing your pool details and will be in touch shortly.
                </p>
                <div className="w-full max-w-sm p-6 bg-slate-50 rounded-2xl border border-slate-100 mb-10 text-left">
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">Next Steps</p>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li>• Review within 2-4 hours</li>
                    <li>• Optional onsite visit if needed</li>
                    <li>• Firm quote via email</li>
                  </ul>
                </div>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition-all shadow-xl"
                >
                  Need more help?
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-12 border border-white relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-bl-[100px] -z-10"></div>
                
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Quote Details</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange}
                        placeholder="John Doe" 
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email</label>
                      <input 
                        required
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange}
                        placeholder="john@example.com" 
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Phone</label>
                      <input 
                        required
                        type="tel" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleChange}
                        placeholder="0466308142" 
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Pool Type</label>
                      <select 
                        name="poolType" 
                        value={formData.poolType} 
                        onChange={handleChange}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all appearance-none cursor-pointer"
                      >
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Realty/Property Manager</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Service Address</label>
                    <input 
                      required
                      type="text" 
                      name="address" 
                      value={formData.address} 
                      onChange={handleChange}
                      placeholder="Sunshine Coast Address" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Plan Interest</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Basic', 'Standard', 'Premium'].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setFormData(p => ({ ...p, pricingTier: tier }))}
                          className={`py-3.5 rounded-2xl border-2 transition-all font-bold text-sm ${
                            formData.pricingTier === tier 
                              ? 'border-sky-500 bg-sky-50 text-sky-700' 
                              : 'border-slate-50 bg-slate-50 text-slate-400 hover:border-slate-100'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Anything else we should know?</label>
                    <textarea 
                      name="message" 
                      value={formData.message} 
                      onChange={handleChange}
                      placeholder="e.g. Pool size, green water, salt vs chlorine..." 
                      rows={3}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all resize-none"
                    ></textarea>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="group w-full bg-sky-500 text-white py-5 rounded-2xl font-extrabold text-xl hover:bg-sky-600 transition-all shadow-xl shadow-sky-500/20 flex items-center justify-center gap-3 disabled:bg-sky-300 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        Get My Free Quote <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                  
                  <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-bold">
                    Typically replied to within 2 hours
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
