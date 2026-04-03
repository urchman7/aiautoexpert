import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Zap, Database, ArrowRight, CheckCircle2, Mail, User, MessageSquare, Menu, X, Loader2 } from 'lucide-react';
import { supabase } from './lib/supabase';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('contact_inquiries')
        .insert([
          { name: formData.name, email: formData.email, message: formData.message }
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-emerald-400">AiAutoExpert</span>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-emerald-400 transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-emerald-400 transition-colors">Case Studies</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
          </div>
          <a href="https://wa.me/2348109156044" target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-950 bg-emerald-400 rounded-lg hover:bg-emerald-300 transition-colors">
            Hire Me
          </a>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-slate-950/95 backdrop-blur-md border-b border-slate-800 p-6 flex flex-col space-y-6 shadow-xl">
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-300 hover:text-emerald-400">Services</a>
            <a href="#portfolio" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-300 hover:text-emerald-400">Case Studies</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-300 hover:text-emerald-400">Contact</a>
            <a href="https://wa.me/2348109156044" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="inline-flex items-center justify-center px-4 py-3 text-base font-bold text-slate-950 bg-emerald-400 rounded-lg hover:bg-emerald-300 transition-colors w-full">
              Hire Me
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950 -z-10"></div>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-6 border border-emerald-500/20">
              Available for new projects
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              I Build CRM Systems That <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Save Time & Increase Revenue</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              GoHighLevel • Make.com • Zapier • Airtable • Monday.com
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                Let's Work Together <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#portfolio" className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl border border-slate-800 transition-all">
                View Case Studies
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-slate-900/50 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Services</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Stop doing manual work. Let automation handle the repetitive tasks so you can focus on closing deals.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Settings className="w-8 h-8 text-emerald-400" />,
                title: "CRM Automation",
                desc: "Automate your customer flow, follow-ups, and pipeline management to increase conversions."
              },
              {
                icon: <Zap className="w-8 h-8 text-amber-400" />,
                title: "Workflow Automation",
                desc: "Connect tools like Zapier & Make to eliminate manual data entry and sync your apps."
              },
              {
                icon: <Database className="w-8 h-8 text-blue-400" />,
                title: "Data Management",
                desc: "Organize and automate complex data structures using Airtable & Google Sheets."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-slate-950 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Case Studies</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Real results from automated systems.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Lead Automation System",
                metric: "10+ Hours Saved/Week",
                desc: "Automated lead capture from Facebook Ads directly into GoHighLevel with instant SMS/Email follow-up sequences.",
                tags: ["GoHighLevel", "Zapier", "Meta Ads"]
              },
              {
                title: "Sales Pipeline Setup",
                metric: "30% Conversion Increase",
                desc: "Built a customized CRM pipeline in Monday.com with automated task assignment and stale-deal reminders.",
                tags: ["Monday.com", "Make.com", "Slack"]
              }
            ].map((study, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-slate-900 p-8 rounded-3xl border border-slate-800 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Database className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                  <div className="inline-block px-4 py-2 bg-emerald-500/10 text-emerald-400 font-semibold rounded-lg mb-6">
                    {study.metric}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{study.title}</h3>
                  <p className="text-slate-400 mb-8 leading-relaxed">{study.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {study.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-950 border border-slate-800 rounded-md text-sm text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Hire Me */}
      <section className="py-24 px-6 bg-emerald-950/20 border-y border-emerald-900/30 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 md:order-1"
            >
              <div className="aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden border border-slate-800 relative z-10 bg-gradient-to-b from-emerald-900/40 to-slate-900 group flex items-end">
                {/* Profile Photo */}
                <img 
                  src="https://i.postimg.cc/8czsrCfk/Whats-App-Image-2026-03-28-at-11-19-27-removebg-preview.png" 
                  alt="CRM Automation Expert" 
                  className="w-full h-full object-cover object-bottom drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] -z-10 rounded-full"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Hire Me?</h2>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-8">
                I combine technical automation skills with real business understanding. I don't just build systems — <span className="text-emerald-400 font-semibold">I build systems that make you money.</span>
              </p>
              <div className="space-y-4">
                {[
                  "Business-First Approach",
                  "Clean, Documented Setup",
                  "Ongoing Support Available"
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    <span className="font-medium text-lg">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-slate-400">Ready to automate your business? Send me a message and I'll get back to you within 24 hours.</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Name</label>
                <div className="relative">
                  <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe" 
                    className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-100 placeholder:text-slate-600" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Email</label>
                <div className="relative">
                  <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com" 
                    className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-100 placeholder:text-slate-600" 
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 ml-1">Message</label>
              <div className="relative">
                <MessageSquare className="w-5 h-5 absolute left-3 top-4 text-slate-500" />
                <textarea 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell me about your current CRM and what you want to automate..." 
                  rows={5}
                  className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-100 placeholder:text-slate-600 resize-none"
                ></textarea>
              </div>
            </div>

            {submitStatus === 'success' && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm text-center"
              >
                Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
            
            {submitStatus === 'error' && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center"
              >
                Failed to send message. Please check your connection or try again later.
              </motion.div>
            )}

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>Sending... <Loader2 className="w-5 h-5 animate-spin" /></>
              ) : (
                <>Send Message <ArrowRight className="w-5 h-5" /></>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 border-t border-slate-800/50">
        <p>© {new Date().getFullYear()} CRM Automation Expert | Built for Upwork Success</p>
      </footer>
    </div>
  );
}
