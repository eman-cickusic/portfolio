import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, 
  Layers, 
  Monitor, 
  CheckCircle2, 
  Activity, 
  ChevronRight, 
  Mail, 
  ExternalLink,
  Shield,
  Zap,
  MousePointer2,
  X,
  Send,
  Linkedin,
  Instagram,
  Lock,
  Scale
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

const NoiseOverlay = () => <div className="noise-overlay" />;

const LegalModal = ({ isOpen, onClose, type }) => {
  const modalRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const ctx = gsap.context(() => {
        gsap.to(modalRef.current, { opacity: 1, display: 'flex', duration: 0.4, ease: 'power3.out' });
        gsap.fromTo(contentRef.current, { y: 50, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, delay: 0.1, ease: 'power4.out' });
      });
      return () => ctx.revert();
    } else {
      document.body.style.overflow = 'auto';
      gsap.to(modalRef.current, { opacity: 0, display: 'none', duration: 0.3, ease: 'power3.in' });
    }
  }, [isOpen]);

  const content = {
    privacy: {
      title: "Privacy Protocol",
      icon: <Lock className="text-clay" />,
      text: [
        "Chamber Studio operates on a foundation of absolute discretion. We collect inquiry data solely for the purpose of establishing a specialized professional relationship.",
        "Zero-Leak Policy: Your project vision, requirements, and communication are strictly contained within our operational environment. We do not utilize third-party tracking or sell data to external entities.",
        "Retention: Data is stored only as long as necessary to maintain the integrity of our partnership or until explicitly requested for removal by the client."
      ]
    },
    terms: {
      title: "Terms of Presence",
      icon: <Scale className="text-clay" />,
      text: [
        "Engagement with Chamber Studio implies an agreement to our Structured Method. We prioritize high-trust partnerships over mass-market volume.",
        "Operational Standard: Every artifact delivered is a custom instrument. Intellectual property rights are governed by individual project protocols defined at the onset of consultation.",
        "Selection Criteria: We reserve the right to decline inquiries that do not align with our specialized practice or strategic value benchmarks."
      ]
    }
  };

  const active = content[type] || content.privacy;

  return (
    <div ref={modalRef} className="fixed inset-0 z-[2000] hidden items-center justify-center p-6 bg-moss/90 backdrop-blur-2xl opacity-0">
      <div ref={contentRef} className="relative w-full max-w-2xl bg-cream rounded-[2.5rem] p-10 md:p-16 shadow-2xl overflow-y-auto max-h-[90dvh]">
        <button onClick={onClose} className="absolute top-8 right-8 text-moss/40 hover:text-moss transition-colors"><X size={24} /></button>
        
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-12 h-12 bg-moss/5 rounded-2xl flex items-center justify-center">{active.icon}</div>
          <h3 className="text-3xl font-bold text-moss">{active.title}</h3>
        </div>

        <div className="space-y-8">
          {active.text.map((paragraph, i) => (
            <p key={i} className="text-moss/70 text-lg leading-relaxed font-light">{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-moss/5 text-center">
          <button onClick={onClose} className="text-xs font-mono uppercase tracking-widest text-moss/40 hover:text-clay transition-colors font-bold">Dismiss Statement</button>
        </div>
      </div>
    </div>
  );
};

const ContactModal = ({ isOpen, onClose, initialIntent }) => {
  const modalRef = useRef(null);
  const contentRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [intent, setIntent] = useState(initialIntent || "Authority Landing System (1.950 €+)");

  useEffect(() => {
    if (initialIntent) setIntent(initialIntent);
  }, [initialIntent]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const ctx = gsap.context(() => {
        gsap.to(modalRef.current, {
          opacity: 1,
          display: 'flex',
          duration: 0.4,
          ease: 'power3.out'
        });
        gsap.fromTo(contentRef.current, 
          { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, delay: 0.1, ease: 'power4.out' }
        );
      });
      return () => {
        ctx.revert();
      };
    } else {
      document.body.style.overflow = 'auto';
      gsap.to(modalRef.current, {
        opacity: 0,
        display: 'none',
        duration: 0.3,
        ease: 'power3.in'
      });
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div 
      ref={modalRef}
      className="fixed inset-0 z-[2000] hidden items-center justify-center p-6 bg-moss/90 backdrop-blur-2xl opacity-0"
    >
      <div 
        ref={contentRef}
        className="relative w-full max-w-2xl bg-cream rounded-[2rem] md:rounded-[3rem] p-6 md:p-16 overflow-y-auto max-h-[90dvh] shadow-2xl"
      >
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-moss/40 hover:text-moss transition-colors"
        >
          <X size={24} />
        </button>

        {submitted ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-clay/10 text-clay rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-3xl font-bold text-moss mb-4">Inquiry Received.</h3>
            <p className="text-moss/60 font-serif italic text-lg">We will review your project and respond within 24 hours.</p>
          </div>
        ) : (
          <>
            <div className="mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-clay font-bold mb-4">Request Consultation</p>
              <h3 className="text-4xl font-bold text-moss mb-6">Start the Protocol.</h3>
              <p className="text-moss/60 text-lg leading-relaxed">
                Provide the details of your vision. We prioritize firms seeking dominant market positioning.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-moss/40 ml-4">Full Name</label>
                  <input required type="text" className="w-full bg-white border border-moss/5 rounded-2xl px-6 py-4 outline-none focus:border-clay/30 transition-colors text-moss" placeholder="e.g. John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-moss/40 ml-4">Company Email</label>
                  <input required type="email" className="w-full bg-white border border-moss/5 rounded-2xl px-6 py-4 outline-none focus:border-clay/30 transition-colors text-moss" placeholder="name@company.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-moss/40 ml-4">Project Intent</label>
                <select 
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                  className="w-full bg-white border border-moss/5 rounded-2xl px-6 py-4 outline-none focus:border-clay/30 transition-colors text-moss appearance-none"
                >
                  <option>Authority Landing System (1.950 €+)</option>
                  <option>Cinematic Hero Suite (650 €+)</option>
                  <option>Authority Accordion Module (250 €+)</option>
                  <option>Custom Strategic Buildout</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-moss/40 ml-4">Vision & Requirements</label>
                <textarea className="w-full bg-white border border-moss/5 rounded-2xl px-6 py-4 outline-none focus:border-clay/30 transition-colors text-moss h-32 resize-none" placeholder="Describe the outcome you are seeking..."></textarea>
              </div>

              <div className="pt-4">
                <p className="text-[10px] text-moss/30 uppercase tracking-wider mb-8 italic leading-relaxed">
                  * Chamber Studio is a specialized practice. We prioritize projects where our structured method delivers the highest strategic value.
                </p>
                <button type="submit" className="w-full btn-magnetic bg-clay text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm group">
                  <span className="relative z-10 flex items-center justify-center">
                    Submit Inquiry <Send className="ml-3 w-4 h-4" />
                  </span>
                  <span className="bg-layer !bg-moss"></span>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

const Navbar = ({ onOpenContact }) => {
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileLinksRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(navRef.current, {
        scrollTrigger: {
          start: 'top -50px',
          toggleActions: 'play none none reverse',
        },
        y: 10,
        backgroundColor: 'rgba(242, 240, 233, 0.6)',
        backdropFilter: 'blur(20px)',
        borderColor: 'rgba(46, 64, 54, 0.1)',
        paddingTop: '12px',
        paddingBottom: '12px',
        color: '#2E4036',
        duration: 0.4,
        ease: 'power3.out'
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(mobileMenuRef.current, { height: '100dvh', duration: 0.6, ease: 'power4.out' });
      gsap.fromTo(mobileLinksRef.current.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2, ease: 'power3.out' });
    } else {
      document.body.style.overflow = 'auto';
      gsap.to(mobileMenuRef.current, { height: 0, duration: 0.5, ease: 'power3.inOut' });
    }
  }, [isMobileMenuOpen]);

  const scrollToTop = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMobileMenuOpen(false); };
  const handleMobileLinkClick = () => { setIsMobileMenuOpen(false); };

  return (
    <>
      <nav ref={navRef} className="fixed top-0 left-1/2 -translate-x-1/2 z-[1000] w-[95%] max-w-5xl mt-6 px-6 py-4 flex items-center justify-between transition-colors duration-300 text-cream border border-transparent glass-pill">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-current hover:text-clay transition-colors relative z-[1001]">
            <div className="flex flex-col gap-1.5 w-6">
              <span className={`h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2 w-6' : 'w-4'}`} />
              <span className={`h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'w-6'}`} />
              <span className={`h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2 w-6' : 'w-3 self-end'}`} />
            </div>
          </button>
          <div onClick={scrollToTop} className="font-outfit font-bold text-xl tracking-tighter cursor-pointer relative z-[1001]">CHAMBER<span className="text-clay">.</span></div>
        </div>
        <div className="hidden md:flex items-center space-x-8 font-outfit text-sm font-medium tracking-wide">
          <a href="#work" className="link-lift">Work</a>
          <a href="#vault" className="link-lift">Vault</a>
          <a href="#offers" className="link-lift">Offers</a>
          <a href="#method" className="link-lift">Method</a>
          <a href="#contact" className="link-lift">Contact</a>
        </div>
        <button onClick={() => onOpenContact()} className="btn-magnetic bg-moss text-cream px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest z-[1001] group">
          <span className="relative z-10 hidden md:inline">Request Consultation</span>
          <span className="relative z-10 md:hidden">Inquire</span>
          <span className="bg-layer"></span>
        </button>
      </nav>
      <div ref={mobileMenuRef} className="fixed inset-0 top-0 left-0 w-full h-0 bg-charcoal z-[999] overflow-hidden flex flex-col justify-center px-8">
        <div ref={mobileLinksRef} className="flex flex-col space-y-8 font-outfit text-4xl font-bold text-cream">
          <a href="#work" onClick={handleMobileLinkClick} className="hover:text-clay transition-colors">Work</a>
          <a href="#vault" onClick={handleMobileLinkClick} className="hover:text-clay transition-colors">The Vault</a>
          <a href="#offers" onClick={handleMobileLinkClick} className="hover:text-clay transition-colors">Offers</a>
          <a href="#method" onClick={handleMobileLinkClick} className="hover:text-clay transition-colors">Method</a>
          <a href="#contact" onClick={handleMobileLinkClick} className="hover:text-clay transition-colors">Contact</a>
        </div>
        <div className="absolute bottom-12 left-8 right-8 pt-8 border-t border-white/10 flex justify-center text-xs font-mono text-white/40 uppercase tracking-widest"><span>Protocol: Active</span></div>
      </div>
    </>
  );
};

const Hero = ({ onOpenContact }) => {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from([headlineRef.current.children, subheadRef.current, ctaRef.current], {
        y: 40, opacity: 0, duration: 1.2, stagger: 0.2, ease: 'power3.out'
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-dvh w-full overflow-hidden bg-charcoal">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=100&w=2560&auto=format" alt="Premium Architecture" className="w-full h-full object-cover opacity-30 scale-105 contrast-125 brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-tr from-charcoal via-charcoal/90 to-transparent" />
      </div>
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center md:justify-end pb-12 md:pb-32 text-center md:text-left">
        <div ref={headlineRef} className="max-w-4xl mx-auto md:mx-0">
          <p className="font-outfit text-cream/60 uppercase tracking-[0.3em] text-[10px] md:text-xs mb-8 md:mb-6">Established Authority</p>
          <h1 className="text-cream text-5xl md:text-8xl leading-[0.9] font-bold">Authority is built in<br /><span className="font-serif italic font-light text-clay text-6xl md:text-[10rem] block mt-6 md:mt-8">Structure.</span></h1>
        </div>
        <div className="mt-16 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-16 md:gap-8">
          <p ref={subheadRef} className="text-cream/80 max-w-md mx-auto md:mx-0 text-lg md:text-xl font-light leading-relaxed">We architect cinematic authority sites for premium service firms who refuse to look generic.</p>
          <div ref={ctaRef} className="flex flex-col md:flex-row items-center w-full md:w-auto gap-8 md:gap-10">
            <button onClick={() => onOpenContact()} className="w-full md:w-auto btn-magnetic bg-clay text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm group"><span className="relative z-10">Request Consultation</span><span className="bg-layer !bg-moss"></span></button>
            <a href="#work" className="text-cream font-outfit font-medium flex items-center group py-2 text-sm md:text-base">View Work <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Offers = ({ onOpenContact }) => {
  const offers = [
    { name: "Authority Landing System", outcome: "Dominant Market Positioning", inclusions: ["Custom GSAP Framework", "Conversion Layer Architecture", "Premium Asset Curation"], timeline: "3–4 Weeks", price: "Starting at 1.950 €" },
    { name: "Cinematic Hero Suite", outcome: "Instant High-Trust Signal", inclusions: ["High-Fidelity Interaction Design", "Authority Copy Framework", "Mobile-First Optimization"], timeline: "1 Week", price: "Starting at 650 €" },
    { name: "Authority Accordion Module", outcome: "Operational Clarity at Scale", inclusions: ["Interactive Process Walkthrough", "Fluid Layout Logic", "Performance Optimized Code"], timeline: "3 Days", price: "Starting at 250 €" }
  ];

  return (
    <section id="offers" className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-moss text-4xl md:text-6xl font-bold mb-6">Productized Authority.</h2>
          <p className="text-moss/60 max-w-xl text-lg">We don't sell hours. We ship instruments of conversion.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, i) => (
            <div key={i} className="group p-10 bg-white border border-moss/5 rounded-4xl hover:border-clay/20 transition-all duration-500 flex flex-col h-full">
              <div className="mb-8">
                <div className="w-12 h-12 bg-moss/5 rounded-2xl flex items-center justify-center mb-6 text-clay">
                  {i === 0 ? <Layers size={24} /> : i === 1 ? <Monitor size={24} /> : <Zap size={24} />}
                </div>
                <h3 className="text-2xl font-bold mb-2">{offer.name}</h3>
                <p className="text-clay font-serif italic text-lg">{offer.outcome}</p>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {offer.inclusions.map((item, j) => (
                  <li key={j} className="flex items-start text-moss/70 text-sm"><CheckCircle2 className="mr-3 w-4 h-4 mt-0.5 text-moss/30" />{item}</li>
                ))}
              </ul>
              <div className="pt-8 border-t border-moss/5 mt-auto">
                <div className="flex justify-between text-xs uppercase tracking-widest font-bold text-moss/40 mb-6"><span>Timeline: {offer.timeline}</span><span>{offer.price}</span></div>
                <button onClick={() => onOpenContact(`${offer.name} (${offer.price.replace("Starting at ", "")}+)`)} className="w-full btn-magnetic bg-moss text-cream py-4 rounded-2xl font-bold uppercase tracking-widest text-xs group"><span className="relative z-10">Select Package</span><span className="bg-layer"></span></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Work = () => {
  const containerRef = useRef(null);
  const projects = [
    { title: "Veritas Partners", industry: "Legal / Finance", problem: "A top-tier law firm looking like a budget template.", solution: "Architected a deep-moss authority system with walnut textures.", result: "42% increase in consultation quality.", image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070" },
    { title: "Aura Architecture", industry: "Premium Real Estate", problem: "Flashy site with zero conversion logic.", solution: "Implemented the Authority Accordion to map project narratives.", result: "$2M in additional pipeline attribution.", image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=2070" }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.result-accent').forEach((accent) => {
        gsap.fromTo(accent, { scaleY: 0 }, { scaleY: 1, duration: 1.5, ease: 'power4.out', scrollTrigger: { trigger: accent, start: 'top 90%' } });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={containerRef} className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-moss text-4xl md:text-6xl font-bold mb-20">Case Studies.</h2>
        <div className="space-y-32">
          {projects.map((project, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-24 items-center`}>
              <div className="flex-1 w-full overflow-hidden rounded-5xl aspect-[4/3] bg-cream group">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
              </div>
              <div className="flex-1 w-full">
                <p className="font-mono text-xs uppercase tracking-widest text-clay mb-4 font-bold">{project.industry}</p>
                <h3 className="text-4xl md:text-5xl font-bold mb-8">{project.title}</h3>
                <div className="space-y-8">
                  <div><h4 className="text-xs uppercase tracking-[0.2em] font-bold text-moss/40 mb-2">Problem</h4><p className="text-moss/80 text-lg leading-relaxed">{project.problem}</p></div>
                  <div><h4 className="text-xs uppercase tracking-[0.2em] font-bold text-moss/40 mb-2">Solution</h4><p className="text-moss/80 text-lg leading-relaxed">{project.solution}</p></div>
                  <div className="p-10 bg-moss/5 rounded-[2.5rem] relative overflow-hidden group/result border border-moss/5">
                    <div className="absolute left-6 top-10 bottom-10 w-1 bg-clay rounded-full origin-top result-accent" />
                    <div className="pl-6"><h4 className="text-xs uppercase tracking-[0.2em] font-bold text-moss/40 mb-2">Result</h4><p className="text-moss font-bold text-xl md:text-2xl leading-tight transition-transform group-hover/result:translate-x-1 duration-500">{project.result}</p></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AuthorityAccordion = () => {
  const [active, setActive] = React.useState(0);
  const panels = [
    { title: "Precision Design", desc: "Every pixel is weighted. No decorative fluff.", icon: <Shield size={20} /> },
    { title: "Cinematic Logic", desc: "Animations that guide, never distract.", icon: <Activity size={20} /> },
    { title: "Discreet Performance", desc: "Sub-second loads for high-value users.", icon: <Zap size={20} /> },
    { title: "Strategic Intent", desc: "Converted users, not just visitors.", icon: <MousePointer2 size={20} /> },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row h-[600px] md:h-[500px] gap-4">
      {panels.map((panel, i) => (
        <div key={i} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className={`relative cursor-pointer overflow-hidden rounded-[2rem] md:rounded-4xl transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${active === i ? 'flex-[5] md:flex-[4] bg-clay' : 'flex-[1] bg-moss'} group`}>
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${active === i ? 'opacity-0' : 'opacity-100'}`}><span className="md:rotate-[-90deg] whitespace-nowrap text-cream/40 font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs group-hover:text-cream transition-colors">{panel.title}</span></div>
          <div className={`absolute inset-0 p-8 md:p-12 flex flex-col justify-center md:justify-end transition-all duration-500 delay-100 ${active === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="w-full max-w-[320px] mx-auto md:mx-0">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-moss text-white rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-xl">{panel.icon}</div>
              <h3 className="text-cream text-2xl md:text-3xl font-bold mb-2 md:mb-4">{panel.title}</h3>
              <p className="text-cream/80 text-sm md:text-lg leading-relaxed">{panel.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const SignatureModules = ({ onOpenContact }) => {
  return (
    <section className="py-32 bg-moss text-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Operational Instruments.</h2>
          <p className="text-cream/40 text-lg">We ship software-grade components as standard.</p>
        </div>
        <div className="mb-20">
          <div className="flex items-center justify-between mb-10 max-w-5xl mx-auto">
            <div className="flex items-center space-x-3 text-clay"><Layers size={20} /><span className="font-mono text-xs uppercase tracking-widest font-bold">Module: Authority Accordion</span></div>
            <span className="text-cream/30 text-xs font-mono">SIGNAL: DISCRETION / CLARITY</span>
          </div>
          <AuthorityAccordion />
          <div className="mt-16 text-center"><button onClick={() => onOpenContact("Authority Accordion Module (250 €+)")} className="btn-magnetic border border-cream/20 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest group"><span className="relative z-10">Deploy this module</span><span className="bg-layer !bg-clay"></span></button></div>
        </div>
      </div>
    </section>
  );
};

const ArtifactVault = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const artifacts = [
    { title: "Legal Case Flow", signal: "Structure", src: "/videos/Recording 2026-03-01 105708.mp4" },
    { title: "Architecture Viewport", signal: "Interaction", src: "/videos/Recording 2026-03-01 105847.mp4" },
    { title: "Financial Telemetry", signal: "Logic", src: "/videos/Recording 2026-03-01 113328.mp4" },
    { title: "Clinic Intake Protocol", signal: "Efficiency", src: "/videos/Recording 2026-03-01 120823.mp4" },
    { title: "Law Firm Dashboard", signal: "System", src: "/videos/Recording 2026-03-01 123000.mp4" },
    { title: "Fluid Motion Module", signal: "Motion", src: "/videos/Recording 2026-03-01 130918.mp4" },
    { title: "Premium Brand Core", signal: "Authority", src: "/videos/Recording 2026-03-01 132441.mp4" },
    { title: "Operational Grid", signal: "Fidelity", src: "/videos/Recording 2026-03-01 140205.mp4" },
  ];

  return (
    <section id="vault" className="py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="text-moss text-4xl md:text-6xl font-bold mb-6">The Vault.</h2>
            <p className="text-moss/60 max-w-xl text-lg leading-relaxed">Live records of custom systems architected for legal, medical, and premium service firms.</p>
          </div>
          <div className="flex items-center space-x-4 text-moss/40 font-mono text-[10px] uppercase tracking-widest font-bold pb-2"><Activity size={14} className="text-clay animate-pulse" /><span>8 Recorded Artifacts Found</span></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {artifacts.map((art, i) => (
            <div key={i} onClick={() => setSelectedVideo(art)} onMouseEnter={(e) => e.currentTarget.querySelector('video').play()} onMouseLeave={(e) => { const v = e.currentTarget.querySelector('video'); v.pause(); v.currentTime = 0; }} className="group relative aspect-video bg-moss rounded-[2rem] overflow-hidden cursor-pointer border border-moss/5">
              <video src={art.src} className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" muted loop playsInline />
              <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none">
                <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500"><span className="bg-clay text-white text-[8px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Focus Available</span><ExternalLink size={16} className="text-white" /></div>
                <div><p className="font-mono text-[9px] uppercase tracking-[0.2em] text-clay font-bold mb-2 group-hover:text-white transition-colors">SIGNAL: {art.signal}</p><h3 className="text-white text-xl font-bold translate-y-2 group-hover:translate-y-0 transition-transform duration-500">{art.title}</h3></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-moss via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
      {selectedVideo && (
        <div className="fixed inset-0 z-[3000] flex items-center justify-center p-4 md:p-12 bg-charcoal/95 backdrop-blur-3xl" onClick={() => setSelectedVideo(null)}>
          <button className="absolute top-8 right-8 text-cream/40 hover:text-cream transition-colors z-10"><X size={32} /></button>
          <div className="relative w-full max-w-6xl aspect-video rounded-[3rem] overflow-hidden shadow-2xl bg-black" onClick={(e) => e.stopPropagation()}>
            <video src={selectedVideo.src} className="w-full h-full object-contain" autoPlay controls playsInline />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"><p className="text-clay font-mono text-xs uppercase tracking-widest font-bold mb-2">Operational Artifact</p><h3 className="text-cream text-3xl font-bold">{selectedVideo.title}</h3></div>
          </div>
        </div>
      )}
    </section>
  );
};

const Method = () => {
  const containerRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.method-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        ScrollTrigger.create({ trigger: card, start: 'top 8%', endTrigger: containerRef.current, end: 'bottom bottom', pin: true, pinSpacing: false, scrub: true, animation: gsap.to(card, { scale: 0.9, opacity: 0.5, filter: 'blur(10px)' }) });
      });
    });
    return () => ctx.revert();
  }, []);

  const steps = [
    { num: "01", title: "Positioning & Structure", desc: "We define your authority quadrant. Who are we ignoring? Who are we commanding? We map the hierarchy and conversion path before a single pixel is placed." },
    { num: "02", title: "System Build", desc: "The core engine. We build custom GSAP modules and operational instruments tailored to your firm's specific conversion goals and performance budgets." },
    { num: "03", title: "Deployment & Refinement", desc: "Precision launch. We run a 48-point QA process before handover, ensuring every micro-interaction signals authority and every lead is captured." }
  ];

  return (
    <section id="method" ref={containerRef} className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-moss text-4xl md:text-6xl font-bold mb-20">The Method.</h2>
        <div className="space-y-[10vh]">
          {steps.map((step, i) => (
            <div key={i} className="method-card sticky top-[8%] h-[75vh] bg-white border border-moss/5 rounded-5xl p-12 md:p-20 flex flex-col justify-between shadow-2xl shadow-moss/5">
              <div className="flex justify-between items-start">
                <span className="font-serif italic text-6xl text-clay">{step.num}</span>
                <div className="text-right"><p className="font-mono text-xs uppercase tracking-widest text-moss/30 font-bold mb-2">Phase</p><p className="font-outfit font-bold uppercase tracking-tighter">Operational Step</p></div>
              </div>
              <div className="max-w-2xl"><h3 className="text-4xl md:text-6xl font-bold mb-8 text-moss">{step.title}</h3><p className="text-moss/70 text-lg md:text-2xl leading-relaxed">{step.desc}</p></div>
              <div className="flex items-center text-moss/40 font-mono text-xs uppercase tracking-widest font-bold"><div className="w-2 h-2 bg-clay rounded-full mr-3 animate-pulse" />Status: In Progress</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  const textRef = useRef(null);
  const pathRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current.children, { scrollTrigger: { trigger: textRef.current, start: 'top 80%' }, opacity: 0, y: 20, stagger: 0.1, duration: 1, ease: 'power3.out' });
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, { strokeDashoffset: 0, duration: 1.5, delay: 0.8, ease: 'power2.inOut', scrollTrigger: { trigger: textRef.current, start: 'top 80%' } });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 bg-charcoal text-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div ref={textRef} className="space-y-12">
          <p className="text-2xl md:text-4xl font-light text-white/80">Most websites try to look modern.</p>
          <p className="text-4xl md:text-7xl font-bold"><span className="text-white">We build sites that</span>{' '}<span className="text-clay italic font-serif">signal</span>{' '}<span className="relative inline-block text-clay">authority.<svg className="absolute -bottom-3 md:-bottom-6 left-0 w-full h-4 text-clay/40 pointer-events-none" viewBox="0 0 300 20" preserveAspectRatio="none"><path ref={pathRef} d="M5 15 Q 150 5 295 15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg></span></p>
          <p className="text-xl md:text-2xl text-cream/60 max-w-3xl mx-auto font-light leading-relaxed pt-8">In the premium space, trust is the only currency that matters. If your site looks like everyone else's, you've already lost the positioning battle.</p>
        </div>
      </div>
    </section>
  );
};

const Contact = ({ onOpenContact }) => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-moss rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-32 text-center text-cream relative overflow-hidden shadow-2xl shadow-moss/20">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 p-8 opacity-10"><Mail size={120} /></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-bold mb-8">Ready to architect your authority?</h2>
            <p className="text-cream/60 text-lg md:text-xl mb-12">We work with premium service firms and high-trust brands. If you're price-shopping, we're not a fit.</p>
            <button onClick={() => onOpenContact()} className="w-full md:w-auto btn-magnetic bg-clay text-white px-8 py-4 md:px-12 md:py-6 rounded-full font-bold uppercase tracking-[0.2em] text-xs md:text-sm group"><span className="relative z-10 group-hover:text-moss transition-colors duration-500">Request Consultation</span><span className="bg-layer !bg-white"></span></button>
            <div className="mt-16 pt-16 border-t border-cream/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 md:gap-16">
              <div className="flex items-center space-x-3"><CheckCircle2 className="text-clay w-4 h-4 md:w-5 md:h-5" /><span className="text-[10px] md:text-sm font-bold uppercase tracking-widest">Structured Execution</span></div>
              <div className="flex items-center space-x-3"><CheckCircle2 className="text-clay w-4 h-4 md:w-5 md:h-5" /><span className="text-[10px] md:text-sm font-bold uppercase tracking-widest">Fixed Pricing</span></div>
              <div className="flex items-center space-x-3"><CheckCircle2 className="text-clay w-4 h-4 md:w-5 md:h-5" /><span className="text-[10px] md:text-sm font-bold uppercase tracking-widest">1:1 Studio Model</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onOpenLegal }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="bg-charcoal text-cream pt-32 pb-12 rounded-t-[4rem] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-32">
          <div className="md:col-span-2">
            <div onClick={scrollToTop} className="font-outfit font-bold text-3xl tracking-tighter mb-6 cursor-pointer">CHAMBER<span className="text-clay">.</span></div>
            <p className="text-cream/40 max-w-sm text-lg leading-relaxed">A specialized creative technology studio building high-fidelity instruments for premium service firms.</p>
            <div className="mt-8 flex space-x-6"><a href="mailto:cickusiceman@gmail.com" className="text-cream/20 hover:text-clay transition-colors"><Mail size={20} /></a></div>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-clay mb-8">Studio Intent</h4>
            <ul className="space-y-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/30">
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-clay rounded-full mr-3" /> Architectural Precision</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-clay rounded-full mr-3" /> Absolute Discretion</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-clay rounded-full mr-3" /> Cinematic Conversion</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-clay rounded-full mr-3" /> Intentional Design</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-clay mb-8">Navigation</h4>
            <ul className="space-y-4 font-outfit text-sm">
              <li><a href="#work" className="text-cream/60 hover:text-cream transition-colors">Work</a></li>
              <li><a href="#vault" className="text-cream/60 hover:text-cream transition-colors">Vault</a></li>
              <li><a href="#offers" className="text-cream/60 hover:text-cream transition-colors">Offers</a></li>
              <li><a href="#method" className="text-cream/60 hover:text-cream transition-colors">Method</a></li>
              <li><a href="#contact" className="text-cream/60 hover:text-cream transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-cream/5 flex flex-col md:flex-row justify-between gap-6">
          <p className="text-cream/20 text-xs font-mono uppercase tracking-widest">© {new Date().getFullYear()} Chamber Studio. All Rights Reserved.</p>
          <div className="flex space-x-8 text-cream/20 text-xs font-mono uppercase tracking-widest">
            <span onClick={() => onOpenLegal('privacy')} className="cursor-pointer hover:text-cream transition-colors">Privacy Protocol</span>
            <span onClick={() => onOpenLegal('terms')} className="cursor-pointer hover:text-cream transition-colors">Terms of Presence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [legalType, setLegalType] = useState('privacy');
  const [initialIntent, setInitialIntent] = useState("");
  const openContact = (intent = "") => { setInitialIntent(intent); setIsContactOpen(true); };
  const closeContact = () => setIsContactOpen(false);
  const openLegal = (type) => { setLegalType(type); setIsLegalOpen(true); };
  const closeLegal = () => setIsLegalOpen(false);

  return (
    <div className="relative antialiased">
      <NoiseOverlay />
      <Navbar onOpenContact={openContact} />
      <main>
        <Hero onOpenContact={openContact} />
        <Offers onOpenContact={openContact} />
        <Work />
        <SignatureModules onOpenContact={openContact} />
        <ArtifactVault />
        <Method />
        <Philosophy />
        <Contact onOpenContact={openContact} />
      </main>
      <Footer onOpenLegal={openLegal} />
      <ContactModal isOpen={isContactOpen} onClose={closeContact} initialIntent={initialIntent} />
      <LegalModal isOpen={isLegalOpen} onClose={closeLegal} type={legalType} />
    </div>
  );
}
