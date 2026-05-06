'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Droplets, 
  Zap, 
  Palmtree, 
  Hammer, 
  Menu, 
  X, 
  Instagram, 
  Mail, 
  MapPin, 
  Phone, 
  ArrowRight, 
  CheckCheck, 
  Loader2, 
  ImageOff,
  Users,
  CheckCircle,
  Clock,
  Shield,
  Camera
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: layered
// Divider Style: D-STAT
// Typography Personality: oversized

const brand = {
  name: "Abuja Handyman",
  tagline: "Modern renovation and post-construction finishing at its finest.",
  description: "Premium facility management and construction services specializing in elite maintenance, CCTV installation, and high-end finishing for Abuja's most prestigious properties.",
  industry: "services",
  region: "Nigeria",
  currency: "₦",
  colors: {
    primary: "#3498db",
    secondary: "#f8f9fa",
    accent: "#0d0d0d"
  }
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1667052673589-b088f6cfd598?auto=format&fit=crop&q=80&w=1200",
  products: [
    "https://images.unsplash.com/photo-1667052673589-b088f6cfd598?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1668515319620-199a4e17ee48?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1644460187708-5e04f6b5ae75?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1528312635006-8ea0bc49ec63?auto=format&fit=crop&q=80&w=800"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1769847933914-a29c8e17aae9?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1668515082190-f2ba6741bb0f?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1609234153285-78b715b9dfd7?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1639242689301-1d51c12f595d?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1558912513-fc28dbbc65ee?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1745867817232-9d92c805f6d2?auto=format&fit=crop&q=80&w=600"
  ]
};

// --- Hooks ---

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

// --- Components ---

function SafeImage({ src, alt, fill, width, height, className, priority }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gray-200 ${className}`}>
        <ImageOff size={28} className="text-gray-400" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg shadow-lg rotate-3 group-hover:rotate-0 transition-transform">
            <span className="text-white font-black text-xl">AH</span>
          </div>
          <span className={`text-2xl font-black tracking-tighter ${scrolled ? 'text-accent' : 'text-white'}`}>
            ABUJA HANDYMAN
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {['Services', 'About', 'Projects'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`font-bold text-sm uppercase tracking-widest hover:text-primary transition-colors ${
                scrolled ? 'text-accent' : 'text-white'
              }`}
            >
              {item}
            </a>
          ))}
          <a href="#contact" className="bg-primary text-white px-6 py-3 rounded-full font-bold text-sm hover:scale-105 transition-transform shadow-lg">
            Book Now
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(true)}>
          <Menu className={scrolled ? 'text-accent' : 'text-white'} size={32} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 bg-accent z-[60] transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-between items-center mb-12">
            <span className="text-white font-black text-2xl tracking-tighter">AH</span>
            <button onClick={() => setIsOpen(false)}><X className="text-white" size={32} /></button>
          </div>
          <div className="flex flex-col gap-8">
            {['Services', 'About', 'Projects', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsOpen(false)}
                className="text-4xl font-black text-white hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="mt-auto pt-12 border-t border-white/10">
            <p className="text-white/40 text-sm">Abuja, Federal Capital Territory</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default function Page() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  const heroRev = useScrollReveal();
  const featRev = useScrollReveal();
  const prodRev = useScrollReveal();
  const aboutRev = useScrollReveal();
  const gallRev = useScrollReveal();
  const testRev = useScrollReveal();
  const contRev = useScrollReveal();

  return (
    <main>
      <Navbar />

      {/* HERO-C Section */}
      <section id="hero" ref={heroRev.ref} className="min-h-screen grid md:grid-cols-[1fr_1fr] items-stretch bg-accent overflow-hidden">
        <div className={`flex flex-col justify-center px-8 md:px-16 py-24 transition-all duration-1000 ${
          heroRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <p className="text-primary font-bold text-xs tracking-[0.4em] uppercase mb-6 opacity-90">
            Renovation • Maintenance • Security
          </p>
          <h1 className="font-heading text-6xl md:text-[5rem] font-black text-white leading-[0.95] tracking-tighter">
            Crafting Abuja's <br />
            <span className="text-primary italic">Finest Spaces</span>
          </h1>
          <p className="text-white/60 mt-8 text-xl max-w-md leading-relaxed">
            From post-construction finishing to 24/7 facility management, we bring the luxury touch to your doorstep.
          </p>
          <div className="flex gap-4 mt-12 flex-wrap">
            <a href="#contact" className="bg-primary text-white px-10 py-5 font-black text-lg
              hover:scale-[1.05] hover:brightness-110 transition-all duration-300 rounded-xl shadow-2xl">
              Book a Consultation
            </a>
          </div>
          <div className="mt-16 flex gap-10 border-t border-white/10 pt-8">
            <div>
              <p className="font-heading text-4xl font-black text-white">150+</p>
              <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Projects Done</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-black text-white">24/7</p>
              <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Available</p>
            </div>
          </div>
        </div>
        <div className={`relative min-h-[50vh] md:min-h-full transition-all duration-1000 delay-300 ${
          heroRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
        }`}>
          <SafeImage src={IMAGES.hero} alt="Construction Site" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-accent via-accent/20 to-transparent" />
        </div>
      </section>

      {/* D-STAT Divider */}
      <div className="bg-primary py-12 relative z-10 -mt-10 mx-6 rounded-3xl shadow-2xl">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20 text-center">
          {[
            { number: '700+', label: 'Social Followers' },
            { number: '150+',  label: 'Projects Completed' },
            { number: '100%', label: 'Quality Guarantee' }
          ].map((s, i) => (
            <div key={i} className="px-8 py-4">
              <p className="text-5xl font-black text-white tracking-tight">{s.number}</p>
              <p className="text-white/70 text-sm mt-1 font-bold uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES - F-ICON-GRID */}
      <section id="services" ref={featRev.ref} className="py-28 px-6 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-heading text-5xl md:text-7xl font-black text-accent tracking-tighter">
              Total Support
            </h2>
            <p className="text-accent/50 mt-4 text-xl max-w-2xl mx-auto">
              Whatever your home needs, we handle it with professional precision and sharp delivery across the FCT.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Precision Plumbing", desc: "Leak-proof installations and rapid repair for elite Abuja homes.", icon: Droplets },
              { title: "Certified Electricals", desc: "Expert wiring and smart load management for modern residences.", icon: Zap },
              { title: "Landscape Artistry", desc: "Curated exterior spaces that complement your architectural vision.", icon: Palmtree },
              { title: "Master Carpentry", desc: "Custom cabinetry and structural woodwork with impeccable detailing.", icon: Hammer }
            ].map((f, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 120}ms` }}
                className={`p-8 rounded-3xl border border-accent/5 bg-white shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group ${
                  featRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <f.icon size={28} />
                </div>
                <h3 className="font-heading font-black text-accent text-2xl leading-tight mb-4">{f.title}</h3>
                <p className="text-accent/60 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT - Split V3 */}
      <section id="about" ref={aboutRev.ref} className="py-28 px-6 bg-accent text-white overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className={`transition-all duration-1000 ${aboutRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <div className="inline-block px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-primary text-xs font-bold uppercase tracking-widest mb-6">
              The Abuja Standard
            </div>
            <h2 className="font-heading text-5xl md:text-6xl font-black mb-8 leading-tight">
              Partners in your property's <span className="text-primary">lifecycle.</span>
            </h2>
            <p className="text-white/60 text-xl leading-relaxed mb-10">
              Founded on the principles of modern renovation, Abuja Handyman is more than just a repair service. We ensure that every wire, pipe, and tile reflects absolute perfection.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary shrink-0"><Shield size={24} /></div>
                <div>
                  <h4 className="font-bold text-lg">Elite Quality</h4>
                  <p className="text-white/40 text-sm">Maitama approved</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary shrink-0"><CheckCircle size={24} /></div>
                <div>
                  <h4 className="font-bold text-lg">Guaranteed</h4>
                  <p className="text-white/40 text-sm">Peace of mind</p>
                </div>
              </div>
            </div>
          </div>
          <div className={`relative aspect-square rounded-3xl overflow-hidden transition-all duration-1000 delay-300 ${
            aboutRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
          }`}>
            <SafeImage src={IMAGES.products[0]} alt="Work quality" fill className="object-cover" />
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
            <div className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20">
              <p className="text-4xl font-black text-white">15+</p>
              <p className="text-white/60 text-xs uppercase tracking-widest">Years Combined Exp.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS - P-STAGGER Reveal V2 */}
      <section id="products" ref={prodRev.ref} className="py-28 px-6 bg-secondary overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <h2 className="font-heading text-5xl md:text-7xl font-black text-accent tracking-tighter">Our Services</h2>
            <p className="text-accent/40 text-xl mt-4">Tiered solutions for the discerning property owner.</p>
          </div>
          
          <div className="space-y-32">
            {[
              { name: "Elite Facility Management", price: "₦250,000", desc: "Comprehensive monthly maintenance for luxury estates covering plumbing, electrical, and security.", img: IMAGES.products[0] },
              { name: "Post-Construction Deep Clean", price: "₦120,000", desc: "Professional industrial cleaning to transform construction sites into move-in ready luxury spaces.", img: IMAGES.products[1] },
              { name: "Smart Security & CCTV", price: "₦450,000", desc: "Full-perimeter surveillance installation with high-definition 4K cameras and mobile monitoring.", img: IMAGES.products[2] },
              { name: "Bespoke Painting", price: "₦185,000", desc: "Master-class painting and carpentry finishing to add that signature premium touch to your interiors.", img: IMAGES.products[3] }
            ].map((p, i) => (
              <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20 transition-all duration-700 ${
                prodRev.isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
              }`}>
                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-[4/3] relative rounded-3xl overflow-hidden shadow-2xl group">
                    <SafeImage src={p.img} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className={`absolute -bottom-6 ${i % 2 === 0 ? '-right-6' : '-left-6'} w-24 h-24 bg-primary rounded-full -z-10 blur-3xl opacity-40`} />
                </div>
                <div className="w-full md:w-1/2">
                  <span className="font-bold text-primary text-sm tracking-[0.2em] uppercase mb-4 block">0{i + 1} — Service</span>
                  <h3 className="font-heading text-4xl md:text-5xl font-black text-accent leading-tight mb-6">{p.name}</h3>
                  <p className="text-accent/60 text-lg leading-relaxed mb-8">{p.desc}</p>
                  <div className="flex items-center gap-6">
                    <span className="text-3xl font-black text-accent">{p.price}</span>
                    <a href="#contact" className="bg-accent text-white px-8 py-4 rounded-xl font-bold hover:bg-primary transition-colors">
                      Book Service
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY - Masonry Reveal V7 */}
      <section id="projects" ref={gallRev.ref} className="py-28 px-6 bg-accent">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-5xl font-black text-white mb-4">Our Portfolio</h2>
          <p className="text-white/40 mb-16 text-xl">A visual journey through our renovation and finishing projects.</p>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {IMAGES.gallery.map((src, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 80}ms` }}
                className={`break-inside-avoid group relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 ${
                  gallRev.isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'
                }`}>
                <SafeImage src={src} alt={`Project ${i + 1}`} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - T-SLIDER */}
      <section ref={testRev.ref} className="py-28 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <h2 className="font-heading text-5xl font-black text-accent tracking-tighter">Client Stories</h2>
        </div>
        <div className="w-full overflow-hidden">
          <div className="flex w-[200%] gap-6 animate-slide-left">
            {[
              { name: "Emeka Adebayo", role: "Homeowner", text: "The finishing on my Maitama property was flawless. They are the only team I trust with my facility management." },
              { name: "Aisha Mohammed", role: "Office Manager", text: "Quick, professional, and very neat. Their cleaning crew is top-notch!" },
              { name: "Babatunde Okafor", role: "Architect", text: "They transformed our site into a home in just two weeks. High-energy and very skilled." },
              { name: "Emeka Adebayo", role: "Homeowner", text: "The finishing on my Maitama property was flawless. They are the only team I trust with my facility management." },
              { name: "Aisha Mohammed", role: "Office Manager", text: "Quick, professional, and very neat. Their cleaning crew is top-notch!" },
              { name: "Babatunde Okafor", role: "Architect", text: "They transformed our site into a home in just two weeks. High-energy and very skilled." }
            ].map((t, i) => (
              <div key={i} className="w-80 md:w-[450px] shrink-0 bg-white shadow-xl rounded-[2rem] p-10 border border-accent/5">
                <div className="flex gap-2 mb-6">
                  {[1,2,3,4,5].map(n => <div key={n} className="w-2.5 h-2.5 rounded-full bg-primary" />)}
                </div>
                <p className="text-accent/80 text-xl leading-relaxed italic mb-8">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4 pt-6 border-t border-accent/5">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-black text-accent">{t.name}</p>
                    <p className="text-accent/40 text-xs font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT - C2 Diagonal Split */}
      <section id="contact" ref={contRev.ref} className="relative overflow-hidden py-32 bg-primary">
        <div className="absolute inset-0 bg-accent [clip-path:polygon(0_0,60%_0,40%_100%,0_100%)] hidden md:block" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${contRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <h2 className="font-heading text-6xl md:text-8xl font-black text-white leading-none mb-8 tracking-tighter">
              Start Your <br />
              <span className="text-primary md:text-white">Renovation.</span>
            </h2>
            <p className="text-white/60 text-xl max-w-md">
              Abuja's premier facility management team is ready. Sharp delivery, nationwide standards.
            </p>
            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4 text-white/80">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Instagram size={20} /></div>
                <span>@abujahandyman</span>
              </div>
              <div className="flex items-center gap-4 text-white/80">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><MapPin size={20} /></div>
                <span>Abuja, Federal Capital Territory</span>
              </div>
            </div>
          </div>

          <div className="w-full max-w-md ml-auto">
            {sent ? (
              <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl text-center animate-scaleIn">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8">
                  <CheckCheck size={40} className="text-primary" />
                </div>
                <h3 className="font-heading text-3xl font-black text-accent mb-4">Inquiry Received</h3>
                <p className="text-accent/60">We'll review your project details and get back to you shortly.</p>
                <button onClick={() => setSent(false)} className="mt-8 text-primary font-bold border-b-2 border-primary/20 hover:border-primary transition-all">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl space-y-4">
                <h3 className="font-heading text-3xl font-black text-accent mb-8">Book Today</h3>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  required
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full bg-secondary border-none rounded-2xl px-6 py-4 text-accent outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="email" 
                    placeholder="Email" 
                    required
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    className="w-full bg-secondary border-none rounded-2xl px-6 py-4 text-accent outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone" 
                    required
                    value={form.phone}
                    onChange={e => setForm({...form, phone: e.target.value})}
                    className="w-full bg-secondary border-none rounded-2xl px-6 py-4 text-accent outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
                <textarea 
                  rows={4} 
                  placeholder="Project Details (Renovation, Cleaning, CCTV...)" 
                  required
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  className="w-full bg-secondary border-none rounded-2xl px-6 py-4 text-accent outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                />
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-accent text-white py-5 rounded-2xl font-black text-lg hover:bg-primary transition-all duration-300 flex items-center justify-center gap-3"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <>Send Message <ArrowRight size={20} /></>}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-accent py-16 px-6 text-white border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-black">AH</div>
              <span className="text-2xl font-black tracking-tighter">ABUJA HANDYMAN</span>
            </div>
            <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
              Elevating the standard of facility management and renovation in the Federal Capital Territory. Sharp delivery, nationwide quality.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/40">
              <li><a href="#hero" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-white/40">
              <li className="flex gap-3"><MapPin size={18} className="text-primary shrink-0" /> Abuja, Nigeria</li>
              <li className="flex gap-3"><Instagram size={18} className="text-primary shrink-0" /> @abujahandyman</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-sm">© {new Date().getFullYear()} Abuja Handyman. All rights reserved.</p>
          <p className="text-white/20 text-xs tracking-widest uppercase font-bold">Made for Excellence</p>
        </div>
      </footer>
    </main>
  );
}