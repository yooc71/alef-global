/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ChevronRight, 
  Target, 
  Zap, 
  BarChart3, 
  Users, 
  Globe, 
  Mail, 
  Clock, 
  Menu, 
  X,
  Linkedin,
  Twitter,
  ExternalLink
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Mission', href: '#mission' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-black/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-black flex items-center justify-center rounded-sm">
            <span className="text-white font-display font-bold text-xl">A</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">ALEF GLOBAL</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium hover:text-brand-accent transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors"
          >
            Get Started
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-black/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-black text-white px-6 py-4 rounded-full font-bold">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-accent/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 border border-black/10 text-xs font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              STRATEGIC CONSULTANCY & MARKETING
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8 text-balance">
              Unlock your <span className="text-zinc-400">Potential</span> with Alef Global.
            </h1>
            <p className="text-xl text-zinc-600 max-w-lg mb-10 leading-relaxed">
              Empowering the software industry through strategic project management and bespoke marketing solutions. We turn vision into measurable success.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:gap-4 transition-all group">
                Start a Project <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border border-black/10 px-8 py-4 rounded-full font-bold hover:bg-black/5 transition-colors">
                View Services
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/consultancy/800/1000" 
                alt="Modern Office" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-xl shadow-xl border border-black/5 max-w-[240px]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-black" />
                </div>
                <div>
                  <div className="text-2xl font-bold">120%</div>
                  <div className="text-[10px] uppercase font-bold text-zinc-400">Growth Rate</div>
                </div>
              </div>
              <p className="text-xs text-zinc-500">Average efficiency increase for our strategic partners in 2024.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://picsum.photos/seed/a/400/500" className="rounded-2xl grayscale" alt="Team" referrerPolicy="no-referrer" />
                <div className="bg-black p-8 rounded-2xl text-white">
                  <h3 className="text-4xl font-display font-bold mb-2">10+</h3>
                  <p className="text-sm text-zinc-400 uppercase tracking-widest font-bold">Years Experience</p>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="bg-brand-accent p-8 rounded-2xl">
                  <Users className="w-8 h-8 mb-4" />
                  <p className="text-sm font-bold uppercase tracking-widest">Global Network</p>
                </div>
                <img src="https://picsum.photos/seed/b/400/500" className="rounded-2xl grayscale" alt="Meeting" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4 block">Our Heritage</span>
            <h2 className="text-5xl font-display font-bold mb-8 tracking-tight">Founded with a vision to empower software.</h2>
            <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
              Alef Global was founded with a vision to empower the software industry through strategic project management and marketing solutions. With a rich heritage in online business, we bring a unique perspective to our consultancy services.
            </p>
            <p className="text-lg text-zinc-600 mb-10 leading-relaxed">
              We understand that the landscape of technology is ever-evolving, and our approach is designed to be as dynamic and adaptable as the industries we serve.
            </p>
            <div className="space-y-4">
              {[
                'Strategic Project Management',
                'Holistic Marketing Solutions',
                'Dynamic Industry Adaptation',
                'Startup & Enterprise Focus'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-bold text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Project Management',
      desc: 'Streamlining complex software development cycles with agile methodologies and strategic oversight.',
      icon: <Target className="w-6 h-6" />,
      color: 'bg-blue-50'
    },
    {
      title: 'Marketing Strategy',
      desc: 'Data-driven marketing solutions tailored to the unique needs of the technology sector.',
      icon: <Zap className="w-6 h-6" />,
      color: 'bg-orange-50'
    },
    {
      title: 'Business Growth',
      desc: 'Helping startups and enterprises navigate challenges to achieve their core business objectives.',
      icon: <BarChart3 className="w-6 h-6" />,
      color: 'bg-green-50'
    },
    {
      title: 'Global Consulting',
      desc: 'Leveraging our international network to provide insights that drive global success.',
      icon: <Globe className="w-6 h-6" />,
      color: 'bg-purple-50'
    }
  ];

  return (
    <section id="services" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-5xl font-display font-bold mb-6 tracking-tight">Tailored solutions for a dynamic industry.</h2>
          <p className="text-zinc-500">From startups to established enterprises, we are committed to helping our clients navigate their challenges.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-3xl border border-black/5 hover:border-black/10 hover:shadow-xl transition-all duration-500 bg-white"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Mission = () => {
  return (
    <section id="mission" className="py-32 bg-black text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-accent/5 skew-x-12 translate-x-1/4" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-6 block">Our Mission</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-10 leading-[1.1] tracking-tighter">
            Setting new benchmarks in innovation and efficiency.
          </h2>
          <p className="text-xl text-zinc-400 mb-12 leading-relaxed">
            Our mission is to provide tailored strategies that not only fit the diverse needs of our clients but also set new benchmarks in innovation and efficiency.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-12">
            <div>
              <h4 className="text-brand-accent font-bold mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-brand-accent rounded-full" />
                Innovation
              </h4>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Constantly pushing boundaries to find new ways to solve old problems in the software space.
              </p>
            </div>
            <div>
              <h4 className="text-brand-accent font-bold mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-brand-accent rounded-full" />
                Efficiency
              </h4>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Optimizing every process to ensure maximum output with minimum waste of resources.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { askAlefAI } from './services/gemini';

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([
    { role: 'ai', content: 'Hello! I am your Alef Global assistant. How can I help you unlock your potential today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const aiResponse = await askAlefAI(userMessage);
      setMessages(prev => [...prev, { role: 'ai', content: aiResponse || 'I am sorry, I could not process that.' }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'ai', content: 'Sorry, I encountered an error. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white rounded-3xl shadow-2xl border border-black/5 w-[350px] sm:w-[400px] h-[500px] flex flex-col overflow-hidden mb-4"
          >
            <div className="bg-black p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-accent rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-black" />
                </div>
                <span className="font-display font-bold">Alef Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-black text-white rounded-tr-none' : 'bg-zinc-100 text-zinc-800 rounded-tl-none'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-100 p-4 rounded-2xl rounded-tl-none flex gap-1">
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-black/5 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 bg-zinc-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-accent transition-all"
              />
              <button type="submit" className="bg-black text-white p-3 rounded-xl hover:bg-zinc-800 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-black text-white rounded-full shadow-2xl flex items-center justify-center group"
      >
        {isOpen ? <X /> : <Zap className="group-hover:text-brand-accent transition-colors" />}
      </motion.button>
    </div>
  );
};

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Contact error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-zinc-50 rounded-[40px] p-12 md:p-24 overflow-hidden relative">
          <div className="grid lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <h2 className="text-5xl font-display font-bold mb-8 tracking-tight">Let's Talk.</h2>
              <p className="text-lg text-zinc-600 mb-12">
                We're always happy to hear from anyone interested in working with or for us. Reach out today to start your journey.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Email Us</div>
                    <div className="font-bold">hello@alef.global</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Hours</div>
                    <div className="font-bold">Mon - Fri: 9am - 6pm</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-black/5">
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-6">
                    <Zap className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-zinc-500 mb-8">Thank you for reaching out. We'll get back to you shortly.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest">Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-accent transition-all" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest">Email</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-accent transition-all" 
                        placeholder="john@company.com" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Subject</label>
                    <input 
                      type="text" 
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-accent transition-all" 
                      placeholder="Project Inquiry" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest">Message</label>
                    <textarea 
                      rows={4} 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-accent transition-all" 
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <button 
                    disabled={status === 'loading'}
                    className="w-full bg-black text-white py-5 rounded-xl font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50"
                  >
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                  {status === 'error' && (
                    <p className="text-red-500 text-xs text-center font-bold uppercase tracking-widest">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-black flex items-center justify-center rounded-sm">
                <span className="text-white font-display font-bold text-xl">A</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tighter">ALEF GLOBAL</span>
            </div>
            <p className="text-zinc-500 max-w-sm leading-relaxed">
              Empowering the software industry through strategic project management and marketing solutions.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#about" className="hover:text-black transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-black transition-colors">Services</a></li>
              <li><a href="#mission" className="hover:text-black transition-colors">Our Mission</a></li>
              <li><a href="#contact" className="hover:text-black transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Social</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-black/5 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-black/5 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-black/5 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-black/5 text-xs font-bold text-zinc-400 uppercase tracking-widest">
          <div>© 2024 Alef Global. All Rights Reserved.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans selection:bg-brand-accent selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Mission />
        <Contact />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}
