import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Star, MapPin, Phone, CheckCircle2, Shield, Sparkles, Anchor, AlignJustify, Smile, Zap, Calendar, Play, HeartPulse, Stethoscope, UserCheck, Maximize2, MoveRight, Clock, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { NAV_ITEMS, SERVICES, DOCTORS, TESTIMONIALS, GALLERY_IMAGES, COMPARISON_DATA, CONTACT_INFO } from './constants';
import { Button } from './components/ui/Button';
import { Reveal } from './components/ui/Reveal';
import { BeforeAfter } from './components/BeforeAfter';
import { WhatsAppFab } from './components/WhatsAppFab';
import { Marquee } from './components/ui/Marquee';

const App: React.FC = () => {
   const [isScrolled, setIsScrolled] = useState(false);
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
   const testimonialRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const handleScroll = () => {
         const shouldBeScrolled = window.scrollY > 20;
         if (isScrolled !== shouldBeScrolled) {
            setIsScrolled(shouldBeScrolled);
         }
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
   }, [isScrolled]);

   const scrollToSection = (id: string) => {
      setIsMobileMenuOpen(false);
      const element = document.querySelector(id);
      if (element) {
         element.scrollIntoView({ behavior: 'smooth' });
      }
   };

   const handleWhatsAppClick = () => {
      window.open('https://wa.me/1234567890', '_blank');
   };

   const scrollTestimonials = (direction: 'left' | 'right') => {
      if (testimonialRef.current) {
         const { current } = testimonialRef;
         // Scroll by roughly one card width (adjust for mobile/desktop)
         const scrollAmount = current.clientWidth < 768 ? current.clientWidth * 0.85 : 400;
         current.scrollBy({ left: direction === 'right' ? scrollAmount : -scrollAmount, behavior: 'smooth' });
      }
   };

   const IconMap: Record<string, React.ReactNode> = {
      Sparkles: <Sparkles size={24} />,
      Anchor: <Anchor size={24} />,
      AlignJustify: <AlignJustify size={24} />,
      ShieldCheck: <Shield size={24} />,
      Smile: <Smile size={24} />,
      Zap: <Zap size={24} />
   };

   return (
      <div className="min-h-screen relative overflow-x-hidden bg-background selection:bg-secondary/20 selection:text-secondary">

         {/* Floating Navbar (Pill Shape) */}
         <nav className={`fixed top-6 left-0 right-0 z-50 transition-all duration-300 px-6 pointer-events-none`}>
            <div className={`pointer-events-auto max-w-[1400px] mx-auto bg-white/90 backdrop-blur-xl border border-white/20 shadow-soft rounded-full px-6 py-3 flex justify-between items-center transition-all ${isScrolled ? 'shadow-lg' : ''}`}>

               <a href="#" className="flex items-center gap-2 group">
                  {/* Logo Icon */}
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white">
                     <span className="font-heading font-bold text-sm">L</span>
                  </div>
                  <span className="font-heading text-lg font-bold tracking-tight">Lumina<span className="text-secondary">.</span></span>
               </a>

               {/* Desktop Nav */}
               <div className="hidden md:flex items-center gap-8">
                  {NAV_ITEMS.map((item) => (
                     <a
                        key={item.label}
                        href={item.href}
                        className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
                        onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                     >
                        {item.label}
                     </a>
                  ))}
               </div>

               <div className="flex items-center gap-4">
                  <Button variant="dark" className="hidden md:flex !py-2.5 !px-6 text-sm gap-2" onClick={handleWhatsAppClick}>
                     <MessageCircle size={16} />
                     Book via WhatsApp
                  </Button>
                  <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                     {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                  </button>
               </div>
            </div>
         </nav>

         {/* Mobile Menu Overlay */}
         {isMobileMenuOpen && (
            <div className="fixed inset-0 z-40 bg-white pt-32 px-6 md:hidden animate-fade-in-up">
               <div className="flex flex-col gap-6">
                  {NAV_ITEMS.map((item) => (
                     <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                        className="text-3xl font-heading font-bold text-primary"
                     >
                        {item.label}
                     </a>
                  ))}
                  <Button variant="primary" fullWidth onClick={handleWhatsAppClick} className="mt-4">
                     Book on WhatsApp
                  </Button>
               </div>
            </div>
         )}

         {/* Hero Section */}
         <main className="pt-32 px-4 md:px-6 pb-6">
            <div className="max-w-[1400px] mx-auto bg-white rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-sm border border-gray-100/50">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                  {/* Left Content (5 cols) */}
                  <div className="relative z-10 lg:col-span-5 flex flex-col items-start text-left">
                     <Reveal>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary mb-8">
                           <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                           <span className="text-xs font-bold uppercase tracking-widest">Accepting New Patients</span>
                        </div>
                     </Reveal>

                     <Reveal delay={100}>
                        <h1 className="font-heading text-5xl md:text-6xl xl:text-7xl font-bold leading-[0.95] tracking-tight mb-8 text-primary">
                           Anxiety-free <br />
                           <span className="text-secondary">dentistry</span> you <br />
                           can trust.
                        </h1>
                     </Reveal>

                     <Reveal delay={200}>
                        <p className="text-lg text-gray-500 leading-relaxed mb-10 max-w-md">
                           We've reimagined the dental experience to be calm, transparent, and human. No judgment, just care.
                        </p>
                     </Reveal>

                     <Reveal delay={300}>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                           <Button variant="dark" withArrow onClick={handleWhatsAppClick} className="shadow-xl shadow-black/10">
                              Book Appointment
                           </Button>
                           <Button variant="outline" onClick={() => scrollToSection('#services')}>
                              View Treatments
                           </Button>
                        </div>
                     </Reveal>

                     {/* Trust Indicators */}
                     <div className="mt-12 flex items-center gap-6 text-gray-400">
                        <div className="flex -space-x-3">
                           {[1, 2, 3, 4].map(i => (
                              <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                 <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Patient" />
                              </div>
                           ))}
                        </div>
                        <div className="text-sm font-medium">
                           <span className="text-primary font-bold">500+</span> 5-star reviews
                        </div>
                     </div>
                  </div>

                  {/* Right Image (7 cols) */}
                  <div className="relative lg:col-span-7 h-[500px] lg:h-[700px] w-full rounded-[2.5rem] overflow-hidden group">
                     <Reveal width="100%" className="h-full">
                        <img
                           src="https://images.unsplash.com/photo-1684607632599-748b1792a116?q=80&w=2600&auto=format&fit=crop"
                           className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                           alt="Calm Patient"
                        />
                        {/* Floating Card Overlay */}
                        <div className="absolute top-8 right-8 bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-lg max-w-[200px] hidden md:block animate-float">
                           <div className="flex items-center gap-3 mb-2">
                              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                 <Clock size={16} />
                              </div>
                              <span className="font-bold text-xs text-primary">No Wait Time</span>
                           </div>
                           <p className="text-[10px] text-gray-500 leading-relaxed">We respect your schedule. Appointments start on time, every time.</p>
                        </div>
                     </Reveal>
                  </div>

               </div>
            </div>
         </main>

         {/* Brand Strip (Animated Marquee) */}
         <div className="py-6 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 opacity-30 grayscale mask-gradient">
               <Marquee speed={40}>
                  {['Invisalign', 'Straumann', 'Philips Zoom', '3M Dental', 'Colgate', 'Oral-B', 'Invisalign', 'Straumann'].map((brand, i) => (
                     <span key={i} className="text-lg md:text-xl font-heading font-bold whitespace-nowrap mx-8">{brand}</span>
                  ))}
               </Marquee>
            </div>
         </div>

         {/* Impact Banner - Value Proposition */}
         <section className="px-4 md:px-6 py-6">
            <div className="max-w-[1400px] mx-auto bg-[#151515] rounded-[3rem] p-10 md:p-20 relative overflow-hidden text-white">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                  <div className="order-2 lg:order-1">
                     <Reveal>
                        <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                           We treat the person, <br />
                           not just the <span className="text-gray-500">teeth</span>.
                        </h2>
                        <p className="text-gray-400 text-lg mb-10 max-w-md font-light leading-relaxed">
                           Dental anxiety is real. We've designed our entire practice around your comfort, from noise-cancelling headphones to sedation options.
                        </p>
                        <div className="grid grid-cols-2 gap-8 mb-10">
                           <div>
                              <h4 className="text-2xl font-bold mb-1">60 min</h4>
                              <p className="text-sm text-gray-500">Initial Consultation</p>
                           </div>
                           <div>
                              <h4 className="text-2xl font-bold mb-1">100%</h4>
                              <p className="text-sm text-gray-500">Pain-Free Guarantee</p>
                           </div>
                        </div>
                        <Button variant="white" className="!rounded-full px-8" onClick={handleWhatsAppClick}>
                           Book Consultation
                        </Button>
                     </Reveal>
                  </div>
                  <div className="order-1 lg:order-2 h-[350px] lg:h-[500px] rounded-[2.5rem] overflow-hidden relative border border-white/10">
                     <Reveal className="h-full" width="100%">
                        <img
                           src="https://images.unsplash.com/photo-1653508310729-7d6d2e2fd6c9?q=80&w=2600&auto=format&fit=crop"
                           className="w-full h-full object-cover opacity-90"
                           alt="Comfortable Dentistry"
                        />
                     </Reveal>
                  </div>
               </div>
            </div>
         </section>

         {/* Services Grid (Updated for Grid Layout) */}
         <section id="services" className="py-24 px-6 bg-background">
            <div className="max-w-[1400px] mx-auto">
               <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                  <div>
                     <span className="text-secondary font-bold uppercase tracking-widest text-xs mb-3 block">Our Expertise</span>
                     <h2 className="font-heading text-4xl lg:text-5xl font-bold text-primary">Comprehensive Care</h2>
                  </div>
                  <p className="text-gray-500 text-lg max-w-md pb-2">
                     From routine hygiene to complex makeovers, we handle it all with a gentle touch.
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {SERVICES.map((service, i) => (
                     <Reveal key={i} width="100%" delay={i * 50}>
                        <div className="group bg-white rounded-[2rem] p-8 border border-gray-100 hover:border-gray-200 hover:shadow-card transition-all duration-300 h-full flex flex-col items-start">
                           <div className="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-500">
                              {IconMap[service.icon]}
                           </div>
                           <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-secondary transition-colors">{service.title}</h3>
                           <p className="text-gray-500 leading-relaxed text-sm mb-6 flex-grow">{service.description}</p>
                           <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                              <ArrowRight size={16} />
                           </div>
                        </div>
                     </Reveal>
                  ))}
               </div>
            </div>
         </section>

         {/* Comparison Section - Redesigned Modern */}
         <section className="py-24 bg-surface px-6 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-background to-transparent z-0 pointer-events-none"></div>

            <div className="max-w-[1400px] mx-auto relative z-10">
               <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                  <Reveal>
                     <span className="text-secondary font-bold uppercase tracking-widest text-xs mb-3 block">Real Results</span>
                     <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">Transformed Smiles</h2>
                  </Reveal>
                  <Reveal delay={100}>
                     <p className="text-gray-500 max-w-md md:text-right leading-relaxed">
                        Technology meets artistry. See the difference precision cosmetic dentistry makes in our patients' lives.
                     </p>
                  </Reveal>
               </div>

               <Reveal width="100%">
                  <div className="mx-auto">
                     <BeforeAfter
                        beforeImage={COMPARISON_DATA.before}
                        afterImage={COMPARISON_DATA.after}
                        label="Smile Makeover"
                     />
                  </div>
               </Reveal>
            </div>
         </section>

         {/* About Section - Tight & Functional Editorial Layout */}
         <section id="about" className="py-20 px-6 bg-background relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto">

               {/* 1. Large Editorial Header */}
               <div className="mb-12 lg:mb-16">
                  <Reveal>
                     <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                        <div className="max-w-3xl">
                           <span className="text-secondary font-bold uppercase tracking-widest text-xs mb-4 block flex items-center gap-2">
                              <span className="w-8 h-[1px] bg-secondary"></span>
                              Our Philosophy
                           </span>
                           <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-[1.05]">
                              Dentistry designed for the <span className="italic font-serif font-light text-gray-400">human</span> experience.
                           </h2>
                        </div>
                        <div className="hidden lg:block mb-2">
                           <Button variant="outline" onClick={() => scrollToSection('#gallery')} className="!px-6 !py-3 text-xs">
                              View Clinic Tour
                           </Button>
                        </div>
                     </div>
                  </Reveal>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

                  {/* 2. Left Side: Functional List (The Standard) */}
                  <div className="lg:col-span-5 order-2 lg:order-1 pt-4 lg:pt-0">
                     <Reveal delay={100}>
                        <h3 className="text-xl font-heading font-bold mb-6">The Lumina Standard</h3>
                        <div className="flex flex-col">
                           {[
                              {
                                 title: "Respect for Time",
                                 desc: "We run on time, every time. No waiting rooms, just a seamless transition to care.",
                                 icon: <Clock size={20} />
                              },
                              {
                                 title: "Radical Transparency",
                                 desc: "Clear pricing and detailed treatment plans before we begin. You are always in control.",
                                 icon: <Shield size={20} />
                              },
                              {
                                 title: "Sensory Intelligence",
                                 desc: "Curated playlists, aromatherapy, and noise-cancelling tech to calm the nervous system.",
                                 icon: <Sparkles size={20} />
                              },
                              {
                                 title: "Holistic Health",
                                 desc: "We treat the mouth as the gateway to the body, focusing on long-term wellness.",
                                 icon: <HeartPulse size={20} />
                              }
                           ].map((item, i) => (
                              <div key={i} className="group py-6 border-b border-gray-100 last:border-0 flex gap-5 hover:bg-surface/50 transition-colors duration-300 px-4 -mx-4 rounded-xl cursor-default">
                                 <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-secondary group-hover:border-secondary transition-all shadow-sm shrink-0">
                                    {item.icon}
                                 </div>
                                 <div>
                                    <h4 className="font-heading font-bold text-lg text-primary mb-1">{item.title}</h4>
                                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                                 </div>
                              </div>
                           ))}
                        </div>
                        <div className="mt-8 flex gap-4">
                           <Button variant="dark" onClick={() => scrollToSection('#doctors')}>Meet the Team</Button>
                        </div>
                     </Reveal>
                  </div>

                  {/* 3. Right Side: Immersive Imagery */}
                  <div className="lg:col-span-7 order-1 lg:order-2 relative">
                     <Reveal width="100%">
                        <div className="relative h-[450px] lg:h-[600px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl">
                           <img
                              src="https://images.unsplash.com/photo-1762625570087-6d98fca29531?q=80&w=2600&auto=format&fit=crop"
                              alt="Clinic Interior"
                              className="w-full h-full object-cover"
                           />
                           {/* Overlay Gradient */}
                           <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                           {/* Classy Floating Card */}
                           <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-xl p-6 rounded-[1.5rem] max-w-sm shadow-xl border border-white/20">
                              <p className="font-serif italic text-xl text-primary mb-3">"We wanted to create a place where patients actually look forward to their appointments."</p>
                              <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                                    <img src={DOCTORS[0].imageUrl} alt="Founder" className="w-full h-full object-cover" />
                                 </div>
                                 <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-primary">Dr. Elena Vasquez</p>
                                    <p className="text-[10px] text-gray-400">Founder & Lead Dentist</p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </Reveal>

                     {/* Decorative Elements */}
                     <div className="absolute top-1/2 -right-12 w-24 h-24 bg-secondary rounded-full blur-3xl opacity-20"></div>
                  </div>

               </div>
            </div>
         </section>

         {/* Doctors Section - Redesigned Modern Interaction */}
         <section id="doctors" className="py-32 px-6 bg-white relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-surface/30 -skew-x-12 translate-x-32 z-0 pointer-events-none"></div>

            <div className="max-w-[1400px] mx-auto relative z-10">
               <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                  <Reveal>
                     <span className="text-secondary font-bold uppercase tracking-widest text-xs mb-3 block">Our Team</span>
                     <h2 className="font-heading text-5xl md:text-6xl font-bold text-primary leading-tight">
                        Meet the <span className="italic font-serif font-light text-gray-400">Experts</span>
                     </h2>
                  </Reveal>
                  <Reveal delay={100}>
                     <div className="flex items-center gap-4">
                        <p className="text-gray-500 max-w-xs text-right hidden md:block">
                           World-class specialists dedicated to your comfort and health.
                        </p>
                        <div className="w-16 h-[1px] bg-gray-300 hidden md:block"></div>
                     </div>
                  </Reveal>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
                  {DOCTORS.map((doctor, i) => (
                     <div key={i} className="group relative h-[600px] w-full rounded-[3rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 bg-gray-100">
                        {/* Image Layer */}
                        <div className="absolute inset-0 w-full h-full">
                           <img
                              src={doctor.imageUrl}
                              alt={doctor.name}
                              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110 grayscale-[10%] group-hover:grayscale-0"
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                        </div>

                        {/* Content Layer */}
                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                           {/* Floating Stats (Experience) - Top Right */}
                           <div className="absolute top-8 right-8 translate-y-[-20px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center">
                                 <span className="block text-2xl font-bold text-white">{parseInt(doctor.experience)}+</span>
                                 <span className="text-[10px] uppercase tracking-wide text-gray-300">Years Exp.</span>
                              </div>
                           </div>

                           <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                              <p className="text-secondary font-bold tracking-widest uppercase text-xs mb-2">{doctor.role}</p>
                              <h3 className="font-heading text-3xl text-white font-bold mb-4">{doctor.name}</h3>

                              {/* Animated Reveal Container */}
                              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                                 <div className="overflow-hidden">
                                    <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                                       <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                                          Specializing in comprehensive treatments with a focus on patient comfort and long-term oral health.
                                       </p>
                                       <button onClick={handleWhatsAppClick} className="flex items-center gap-2 text-white border-b border-white/30 pb-1 hover:border-white transition-colors text-sm font-medium">
                                          Book Consultation <MoveRight size={16} />
                                       </button>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Testimonials - Sliding Section */}
         <section id="testimonials" className="py-24 px-6 bg-surface">
            <div className="max-w-[1400px] mx-auto">
               <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                  <div>
                     <span className="text-secondary font-bold uppercase tracking-widest text-xs mb-3 block">Testimonials</span>
                     <h2 className="font-heading text-4xl font-bold">Patient Stories</h2>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="flex gap-1 text-secondary">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="currentColor" />)}
                        <span className="text-primary font-bold ml-2">4.9/5 Average</span>
                     </div>
                     {/* Navigation Buttons */}
                     <div className="flex gap-2">
                        <button
                           onClick={() => scrollTestimonials('left')}
                           className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-white hover:shadow-md transition-all active:scale-95"
                           aria-label="Previous testimonial"
                        >
                           <ChevronLeft size={20} />
                        </button>
                        <button
                           onClick={() => scrollTestimonials('right')}
                           className="w-12 h-12 rounded-full bg-white border border-transparent shadow-md flex items-center justify-center hover:scale-105 transition-all active:scale-95"
                           aria-label="Next testimonial"
                        >
                           <ChevronRight size={20} />
                        </button>
                     </div>
                  </div>
               </div>

               {/* Slider Container */}
               <div
                  ref={testimonialRef}
                  className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0"
               >
                  {TESTIMONIALS.map((t, i) => (
                     <Reveal key={i} delay={i * 50} className="min-w-[85vw] md:min-w-[400px] snap-center h-full flex-shrink-0">
                        <div className="bg-white p-10 rounded-[2.5rem] h-full shadow-sm hover:shadow-card transition-shadow duration-300 border border-gray-100/50 flex flex-col">
                           <div className="text-5xl text-secondary opacity-20 font-serif mb-6 leading-none">"</div>
                           <p className="text-lg text-primary font-medium leading-relaxed mb-8 flex-grow">
                              {t.quote}
                           </p>
                           <div className="flex items-center gap-4 mt-auto">
                              <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center font-bold text-gray-500 text-lg">
                                 {t.author.charAt(0)}
                              </div>
                              <div>
                                 <p className="font-bold text-base">{t.author}</p>
                                 <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">{t.detail}</p>
                              </div>
                           </div>
                        </div>
                     </Reveal>
                  ))}
               </div>
            </div>
         </section>

         {/* Gallery Section - Bento Grid */}
         <section id="gallery" className="py-24 bg-white px-6">
            <div className="max-w-[1400px] mx-auto">
               <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                  <Reveal>
                     <span className="text-secondary font-bold uppercase tracking-widest text-xs mb-3 block">Our Space</span>
                     <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary">Designed for Serenity</h2>
                  </Reveal>
                  <Reveal delay={100}>
                     <p className="text-gray-500 max-w-sm md:text-right">
                        We've created a calming environment that feels more like a wellness sanctuary than a dental clinic.
                     </p>
                  </Reveal>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[280px] gap-6">
                  {GALLERY_IMAGES.map((img, i) => (
                     <Reveal
                        key={img.id}
                        delay={i * 100}
                        className={`${img.className || ''} rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300`}
                        width="100%"
                     >
                        <div className="group relative w-full h-full">
                           <img
                              src={img.src}
                              alt={img.alt}
                              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                              loading="lazy"
                           />
                           <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                           <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                              <div className="bg-white/95 backdrop-blur-md py-3 px-5 rounded-2xl inline-block">
                                 <p className="text-primary font-bold text-sm">{img.alt}</p>
                              </div>
                           </div>
                        </div>
                     </Reveal>
                  ))}
               </div>
            </div>
         </section>

         {/* Location & Contact - New Section */}
         <section id="contact" className="py-24 px-6 bg-surface/30">
            <div className="max-w-[1400px] mx-auto">
               <div className="bg-[#1A1A1A] rounded-[3rem] p-6 md:p-12 lg:p-16 text-white overflow-hidden relative">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 relative z-10">
                     <div>
                        <span className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-6 block">Visit Us</span>
                        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8">Ready to smile?</h2>

                        <div className="space-y-8 mb-12">
                           <div className="flex items-start gap-6">
                              <MapPin className="mt-1 text-gray-400" />
                              <div>
                                 <h4 className="font-bold text-xl mb-2">Our Location</h4>
                                 <p className="text-gray-400 leading-relaxed text-lg">{CONTACT_INFO.address}</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-6">
                              <Clock className="mt-1 text-gray-400" />
                              <div>
                                 <h4 className="font-bold text-xl mb-2">Opening Hours</h4>
                                 <p className="text-gray-400 leading-relaxed text-lg">{CONTACT_INFO.timings}</p>
                              </div>
                           </div>
                           <div className="flex items-start gap-6">
                              <Phone className="mt-1 text-gray-400" />
                              <div>
                                 <h4 className="font-bold text-xl mb-2">Contact</h4>
                                 <p className="text-gray-400 leading-relaxed text-lg">{CONTACT_INFO.phone}</p>
                                 <p className="text-gray-400 text-lg">{CONTACT_INFO.email}</p>
                              </div>
                           </div>
                        </div>

                        <Button variant="white" fullWidth={false} onClick={handleWhatsAppClick} className="!rounded-full px-10">
                           Book Appointment
                        </Button>
                     </div>

                     {/* Map / Image Placeholder */}
                     <div className="relative min-h-[400px] rounded-[2.5rem] overflow-hidden border border-white/10">
                        <iframe
                           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153169!3d-37.817323442021134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sus!4v1620240000000!5m2!1sen!2sus"
                           width="100%"
                           height="100%"
                           style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
                           allowFullScreen
                           loading="lazy"
                           className="absolute inset-0"
                        ></iframe>

                        {/* Floating Contact Card */}
                        <div className="absolute bottom-6 left-6 right-6 bg-white text-primary p-6 rounded-3xl shadow-lg">
                           <div className="flex justify-between items-center">
                              <div>
                                 <p className="text-xs font-bold text-gray-400 uppercase">Next Available</p>
                                 <p className="font-bold text-lg">Tomorrow, 10:00 AM</p>
                              </div>
                              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
                                 <ArrowRight size={18} />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Footer */}
         <footer className="bg-white pt-24 pb-12 px-6 border-t border-gray-100">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
               <div className="col-span-1 md:col-span-2">
                  <a href="#" className="flex items-center gap-2 mb-6">
                     <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white">
                        <span className="font-heading font-bold text-sm">L</span>
                     </div>
                     <span className="font-heading text-xl font-bold">Lumina.</span>
                  </a>
                  <p className="text-gray-500 max-w-sm leading-relaxed">
                     Redefining the dental experience with modern technology and human-centric care. Your comfort is our priority.
                  </p>
               </div>
               <div>
                  <h4 className="font-bold mb-6">Quick Links</h4>
                  <ul className="space-y-4 text-gray-500">
                     <li><a href="#" className="hover:text-black transition-colors">Home</a></li>
                     <li><a href="#services" className="hover:text-black transition-colors">Treatments</a></li>
                     <li><a href="#doctors" className="hover:text-black transition-colors">Specialists</a></li>
                     <li><a href="#gallery" className="hover:text-black transition-colors">Clinic Tour</a></li>
                  </ul>
               </div>
               <div>
                  <h4 className="font-bold mb-6">Legal</h4>
                  <ul className="space-y-4 text-gray-500">
                     <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
                     <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
                     <li><a href="#" className="hover:text-black transition-colors">Cookie Policy</a></li>
                  </ul>
               </div>
            </div>
            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 pt-8 border-t border-gray-100">
               <p>&copy; 2025 Lumina Dental. All rights reserved.</p>
               <div className="flex gap-6 mt-4 md:mt-0">
                  <span>Designed for Calm</span>
               </div>
            </div>
         </footer>

         <WhatsAppFab />
      </div>
   );
};

export default App;