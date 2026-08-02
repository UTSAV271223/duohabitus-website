"use client";

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

// --- Service Card Component (3D Tilt) ---
const ServiceCard = ({ title, category, mediaType, mediaSrc, accent, link, spanClasses, description, isGraphicDesign, onOpenModal }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const rX = (mouseY / height - 0.5) * -8;
    const rY = (mouseX / width - 0.5) * 8;
    x.set(rX);
    y.set(rY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (isGraphicDesign) {
      e.preventDefault();
      onOpenModal(mediaSrc);
    }
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        rotateX: mouseXSpring,
        rotateY: mouseYSpring,
        transformStyle: "preserve-3d",
      }}
      className={`relative group rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/80 transition-colors duration-500 cursor-crosshair flex flex-col justify-end ${spanClasses}`}
    >
      <div className={`absolute inset-0 z-10 border-2 border-transparent ${accent === 'yellow' ? 'group-hover:border-[#FFDE59]/60' : 'group-hover:border-[#F00000]/60'} transition-colors duration-700 pointer-events-none rounded-2xl`}></div>

      <div className="absolute inset-0 w-full h-full transform translate-z-0">
        {mediaType === 'video' ? (
          <video 
            src={mediaSrc} 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-35 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <img 
            src={mediaSrc} 
            alt={title} 
            className="w-full h-full object-cover opacity-35 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20 opacity-95 group-hover:opacity-75 transition-opacity duration-700"></div>
      </div>

      <div 
        style={{ transform: "translateZ(40px)" }}
        className="relative z-20 p-6 md:p-10 w-full flex flex-col justify-between h-full"
      >
        <div className="flex justify-between items-start">
          <span className={`text-xs font-bold uppercase tracking-[0.25em] px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-zinc-800 ${accent === 'yellow' ? 'text-[#FFDE59]' : 'text-[#F00000]'}`}>
            {category} {isGraphicDesign && "(Click to View Full)"}
          </span>
          {link && (
            <a 
              href={link} 
              target="_blank" 
              rel="noreferrer" 
              onClick={(e) => e.stopPropagation()} 
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white transition-colors duration-300 group/btn"
            >
              <svg className="w-5 h-5 text-white group-hover/btn:text-black transform -rotate-45 group-hover/btn:rotate-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
          )}
        </div>

        <div className="mt-auto pt-10">
          <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight mb-2">
            {title}
          </h3>
          {description && (
            <p className="text-zinc-300 text-sm md:text-base font-light leading-relaxed group-hover:text-white transition-colors">
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function DuohabitusWebsite() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, 100]);
  
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Web Development / Landing Page',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New Project Inquiry from ${formData.name} - Duohabitus`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProject Type: ${formData.projectType}\n\nProject Details:\n${formData.message}`
    );
    window.location.href = `mailto:contact.duohabitus@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus('Redirecting to your email client with message prepared!');
  };

  const workflowSteps = [
    { num: "01", title: "Discovery & Blueprint", desc: "We deconstruct your brand narrative, audit your digital positioning, and architect a custom roadmap designed for maximum conversion and cinematic impact." },
    { num: "02", title: "Visual Engineering", desc: "Combining rigorous web systems, cutting-edge AI architectures, and high-impact motion graphics to build assets that stand completely apart." },
    { num: "03", title: "Refinement & Polish", desc: "Rigorous testing across frame rates, devices, and user flows to ensure seamless execution down to the last millisecond." },
    { num: "04", title: "Deployment & Scaling", desc: "Launching your ecosystem live with optimized performance, ongoing social dominance strategies, and conversion tracking." }
  ];

  return (
    <div className="bg-[#000000] text-white min-h-screen font-sans selection:bg-[#FFDE59] selection:text-black overflow-x-hidden">
      
      {/* --- LIGHTBOX MODAL FOR GRAPHIC DESIGN --- */}
      <AnimatePresence>
        {modalImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
          >
            <div className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center">
              <button 
                onClick={() => setModalImage(null)}
                className="absolute top-4 right-4 z-50 px-4 py-2 bg-white/10 hover:bg-white text-white hover:text-black rounded-full font-bold uppercase text-xs transition-colors"
              >
                Close [X]
              </button>
              <img 
                src={modalImage} 
                alt="Full Graphic Design" 
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-zinc-800"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FLOATING HEADER / NAV --- */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 w-full z-40 px-6 md:px-12 py-6 flex justify-between items-center bg-black/50 backdrop-blur-xl border-b border-zinc-900/60"
      >
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Duohabitus" className="w-8 h-8 object-contain" />
          <span className="font-black uppercase tracking-tighter text-lg">Duohabitus</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-zinc-300 font-bold">
          <a href="#" className="hover:text-[#FFDE59] transition-colors">Home</a>
          <a href="#genesis" className="hover:text-[#FFDE59] transition-colors">About</a>
          <a href="#arsenal" className="hover:text-[#FFDE59] transition-colors">Services</a>
          <a href="#process" className="hover:text-[#FFDE59] transition-colors">Process</a>
          <a href="#contact" className="hover:text-[#FFDE59] transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-2xl filter drop-shadow" role="img" aria-label="India Flag">🇮🇳</span>
        </div>
      </motion.header>

      {/* 1. CINEMATIC HERO SECTION */}
      <motion.section 
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6"
      >
        <div className="absolute top-1/4 left-1/4 w-[35vw] h-[35vw] bg-[#FFDE59] rounded-full mix-blend-screen filter blur-[140px] opacity-15 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-[#F00000] rounded-full mix-blend-screen filter blur-[140px] opacity-15 animate-pulse delay-1000"></div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-6">
            <img src="/logo.png" alt="Duohabitus Logo" className="w-16 h-16 md:w-24 md:h-24 object-contain drop-shadow-2xl animate-bounce" />
            <span className="text-xs uppercase tracking-[0.4em] px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300">
              Digital Agency & Engineering Studio
            </span>
          </div>
          
          <h1 className="text-[14vw] md:text-[9vw] font-black uppercase tracking-tighter leading-none m-0 text-white">
            Duohabitus
          </h1>
          
          <p className="mt-6 text-lg md:text-2xl text-zinc-400 font-light tracking-[0.3em] uppercase">
            Two Minds. <span className="text-[#F00000] font-bold">One Impact.</span>
          </p>

          <p className="mt-6 max-w-2xl text-sm md:text-base text-zinc-400 font-light leading-relaxed text-center">
            We engineer high-performance web applications, immersive AI SaaS architectures, viral motion graphics, and elite digital brand ecosystems that command attention and drive exponential growth.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <a href="#arsenal" className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#FFDE59] to-[#ffa500] text-black font-bold uppercase tracking-wider text-sm hover:opacity-95 transition-opacity shadow-lg shadow-[#FFDE59]/20">
              Explore Our Arsenal
            </a>
            <a href="#contact" className="px-8 py-4 rounded-xl border border-zinc-800 bg-zinc-900/60 text-white font-bold uppercase tracking-wider text-sm hover:bg-zinc-800 transition-colors">
              Initiate Project
            </a>
          </div>
        </motion.div>
      </motion.section>

      {/* 2. PHILOSOPHY & GENESIS SECTION */}
      <section id="genesis" className="relative w-full py-32 bg-[#000000] px-6 md:px-12 border-t border-zinc-900 z-20">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#FFDE59] text-xs font-bold uppercase tracking-[0.3em] block mb-4">The Genesis</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight mb-8">
              Engineered for absolute digital dominance.
            </h2>
            <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed mb-6">
              In a digital landscape saturated with generic templates and uninspired design, Duohabitus was forged on a singular conviction: true market leadership requires the seamless fusion of rigorous technical architecture and visceral visual storytelling.
            </p>
            <p className="text-zinc-500 font-light text-sm md:text-base leading-relaxed">
              We do not just build websites or edit videos—we build complete digital ecosystems. Every line of code, every pixel, and every frame of motion is deliberately calibrated to elevate your brand above the noise.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-zinc-950 border border-zinc-800 flex flex-col justify-between">
              <span className="text-4xl md:text-6xl font-black text-[#FFDE59]">100%</span>
              <p className="text-xs uppercase tracking-widest text-zinc-400 mt-4">Custom Architecture & Bespoke Code</p>
            </div>
            <div className="p-8 rounded-2xl bg-zinc-950 border border-zinc-800 flex flex-col justify-between mt-8">
              <span className="text-4xl md:text-6xl font-black text-[#F00000]">2X</span>
              <p className="text-xs uppercase tracking-widest text-zinc-400 mt-4">Accelerated Brand Impact & Conversion</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUNDERS SECTION ("THE TWO MINDS") */}
      <section id="architects" className="relative w-full min-h-screen py-32 bg-[#000000] px-6 md:px-12 z-25">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#FFDE59] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Leadership</span>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6">
              The <span className="text-[#FFDE59]">Two</span> Minds
            </h2>
            <p className="text-zinc-400 text-sm md:text-base uppercase tracking-widest">
              Two specialized experts united under one mission: delivering unmatched digital excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            
            {/* Utsav Verma */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="group relative flex flex-col bg-zinc-950 rounded-2xl p-6 md:p-8 border border-zinc-800/80 hover:border-[#FFDE59] transition-all duration-700"
            >
              <div className="w-full aspect-[4/5] overflow-hidden rounded-xl bg-zinc-900 mb-8 relative">
                 <img 
                   src="/utsav.jpeg" 
                   alt="Utsav Verma" 
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.2s] ease-in-out group-hover:scale-105" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
                 <div className="absolute top-6 left-6">
                   <span className="px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-[#FFDE59] text-xs font-bold uppercase tracking-widest border border-zinc-800">
                     Lead Architect
                   </span>
                 </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">Utsav Verma</h3>
                <a 
                  href="https://utsavsportfolio.framer.wiki/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 text-[#FFDE59] text-xs font-bold uppercase tracking-widest hover:bg-[#FFDE59] hover:text-black transition-colors"
                >
                  View Portfolio ↗
                </a>
              </div>
              <p className="text-[#FFDE59] text-sm uppercase tracking-widest font-bold mb-4">Design / Web / AI SaaS Architecture</p>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Specializing in high-end web development, futuristic user experience design, and scalable AI-driven product ecosystems. Utsav transforms complex requirements into flawless digital interfaces.
              </p>
            </motion.div>

            {/* Pramansh P. Pandey */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group relative flex flex-col bg-zinc-950 rounded-2xl p-6 md:p-8 border border-zinc-800/80 hover:border-[#F00000] transition-all duration-700 md:mt-16"
            >
              <div className="w-full aspect-[4/5] overflow-hidden rounded-xl bg-zinc-900 mb-8 relative">
                 <img 
                   src="/pramansh.jpeg" 
                   alt="Pramansh Praveen Pandey" 
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.2s] ease-in-out group-hover:scale-105" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
                 <div className="absolute top-6 right-6">
                   <span className="px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-[#F00000] text-xs font-bold uppercase tracking-widest border border-zinc-800">
                     Creative Director
                   </span>
                 </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">Pramansh P. Pandey</h3>
                <a 
                  href="https://inspirational-rule-872884.framer.app/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 text-[#F00000] text-xs font-bold uppercase tracking-widest hover:bg-[#F00000] hover:text-white transition-colors"
                >
                  View Portfolio ↗
                </a>
              </div>
              <p className="text-[#F00000] text-sm uppercase tracking-widest font-bold mb-4">Motion / Video / Social Strategy</p>
              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Mastering cinematic cuts, viral clipping, and high-retention social content. Pramansh builds magnetic brand presence and storytelling frameworks that captivate global audiences.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION ("OUR ARSENAL") */}
      <section id="arsenal" className="relative w-full min-h-screen py-32 bg-[#000000] px-4 md:px-12 z-30">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-end mb-16"
          >
            <div>
              <span className="text-[#FFDE59] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Capabilities</span>
              <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none">
                Our <span className="text-zinc-600">Arsenal</span>
              </h2>
            </div>
            <p className="text-zinc-400 max-w-md text-sm uppercase tracking-widest mt-6 md:mt-0 font-light">
              Precision engineering across design, development, AI, and motion graphics.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[340px] gap-6">
            <ServiceCard 
              title="Digital Experiences" 
              category="Web / Landing Pages" 
              mediaType="image" 
              mediaSrc="/web-design.png" 
              accent="yellow"
              link="https://molecule-lkw.lovable.app/"
              spanClasses="md:col-span-3 md:row-span-2"
              description="We provide full-stack web development, responsive Framer & React landing pages, e-commerce stores, and high-performance SEO-optimized speed architecture."
            />
            <ServiceCard 
              title="Viral Clipping" 
              category="Short-form Content" 
              mediaType="video" 
              mediaSrc="/clipping.MOV" 
              accent="red"
              spanClasses="md:col-span-1 md:row-span-2"
              description="High-retention vertical edits engineered for Instagram Reels, TikTok, and YouTube Shorts with dynamic captions, sound design, and hook optimization."
            />
            <ServiceCard 
              title="Visual Identity" 
              category="Graphic Design" 
              mediaType="image" 
              mediaSrc="/graphic-design.png" 
              accent="yellow"
              isGraphicDesign={true}
              onOpenModal={setModalImage}
              spanClasses="md:col-span-2 md:row-span-1"
              description="Brand guidelines, 3D typography, striking poster compositions, and complete social kits. Click to view full image resolution."
            />
            <ServiceCard 
              title="Cinematic Cuts" 
              category="Long-form Video" 
              mediaType="video" 
              mediaSrc="/long-video.MOV" 
              accent="red"
              spanClasses="md:col-span-2 md:row-span-1"
              description="Professional long-form YouTube editing, documentary-style cuts, color grading, and immersive sound mixing."
            />
            <ServiceCard 
              title="AI Ecosystems" 
              category="Digital Products (SaaS)" 
              mediaType="image" 
              mediaSrc="/saas-product.png" 
              accent="yellow"
              link="https://utsav-vault.myshopify.com/collections/ai-business-tools"
              spanClasses="md:col-span-2 md:row-span-1"
              description="Next-generation SaaS platforms, automated AI workflows, custom prompt architectures, and digital business tools."
            />
            <ServiceCard 
              title="Brand Command" 
              category="Social Media Manager" 
              mediaType="image" 
              mediaSrc="/social-media.png" 
              accent="red"
              spanClasses="md:col-span-1 md:row-span-1"
              description="Comprehensive social channel management, content calendar scheduling, analytics tracking, and audience engagement."
            />
            <ServiceCard 
              title="Narrative Architecture" 
              category="Content Writing" 
              mediaType="image" 
              mediaSrc="/content-writing.png" 
              accent="yellow"
              spanClasses="md:col-span-1 md:row-span-1"
              description="Compelling sales copy, email newsletters, high-converting landing page scripts, and consistent brand voice guidelines."
            />
          </div>
        </div>
      </section>

      {/* 5. WORKFLOW / PROCESS SECTION */}
      <section id="process" className="relative w-full py-32 bg-[#000000] px-6 md:px-12 border-t border-zinc-900 z-35">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#FFDE59] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Execution Method</span>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6">
              How We <span className="text-[#FFDE59]">Operate</span>
            </h2>
            <p className="text-zinc-400 text-sm md:text-base uppercase tracking-widest">
              A seamless, transparent 4-stage pipeline from vision to market dominance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setActiveStep(idx)}
                className={`p-8 rounded-2xl bg-zinc-950 border transition-all duration-500 flex flex-col justify-between ${activeStep === idx ? 'border-[#FFDE59] shadow-lg shadow-[#FFDE59]/5' : 'border-zinc-800'}`}
              >
                <div>
                  <span className="text-4xl font-black text-zinc-700 block mb-6">{step.num}</span>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-3">{step.title}</h3>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">{step.desc}</p>
                </div>
                <div className={`w-full h-1 mt-8 rounded-full transition-colors duration-500 ${activeStep === idx ? 'bg-[#FFDE59]' : 'bg-zinc-800'}`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT & INITIATE PROJECT FORM SECTION */}
      <section id="contact" className="relative w-full py-32 bg-[#000000] px-6 md:px-12 border-t border-zinc-900 z-40">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Column: Info & Direct Links */}
            <div>
              <span className="text-[#FFDE59] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Get in Touch</span>
              <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-6">
                Initiate <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFDE59] to-[#F00000]">The Project.</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base uppercase tracking-widest font-light mb-12">
                Ready to upgrade your digital presence? Fill out the project form or reach out directly through our channels below.
              </p>

              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#FFDE59] group-hover:border-[#FFDE59] transition-colors">
                    ✉️
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Direct Email</p>
                    <a href="mailto:contact.duohabitus@gmail.com" className="text-lg md:text-xl text-white font-medium hover:text-[#FFDE59] transition-colors">
                      contact.duohabitus@gmail.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#25D366] group-hover:border-[#25D366] transition-colors">
                    💬
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">WhatsApp</p>
                    <a href="https://wa.me/918960155803" target="_blank" rel="noreferrer" className="text-lg md:text-xl text-white font-medium hover:text-[#25D366] transition-colors">
                      +91 8960155803
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#E1306C] group-hover:border-[#E1306C] transition-colors">
                    📸
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Instagram Network</p>
                    <a href="https://instagram.com/duohabitus" target="_blank" rel="noreferrer" className="text-lg md:text-xl text-white font-medium hover:text-[#E1306C] transition-colors">
                      @duohabitus
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Project Form */}
            <div className="bg-zinc-950 p-8 md:p-10 rounded-2xl border border-zinc-800/80 shadow-2xl">
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white mb-2">Project Brief Form</h3>
              <p className="text-zinc-400 text-xs uppercase tracking-widest mb-8">Submit your details and requirements directly to our inbox.</p>
              
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-400 mb-2 font-bold">Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleFormChange}
                    placeholder="John Doe" 
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#FFDE59] transition-colors text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-zinc-400 mb-2 font-bold">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      value={formData.email} 
                      onChange={handleFormChange}
                      placeholder="john@example.com" 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#FFDE59] transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-zinc-400 mb-2 font-bold">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleFormChange}
                      placeholder="+91 98765 43210" 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#FFDE59] transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-400 mb-2 font-bold">Select Service / Project Type</label>
                  <select 
                    name="projectType" 
                    value={formData.projectType} 
                    onChange={handleFormChange}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#FFDE59] transition-colors text-sm"
                  >
                    <option value="Web Development / Landing Page">Digital Experiences (Web / Landing Page)</option>
                    <option value="Viral Clipping / Short-form">Viral Clipping (Short-form Video)</option>
                    <option value="Visual Identity / Graphic Design">Visual Identity (Graphic Design)</option>
                    <option value="Cinematic Cuts / Long-form">Cinematic Cuts (Long-form Video)</option>
                    <option value="AI Ecosystems / SaaS">AI Ecosystems (Digital Products / SaaS)</option>
                    <option value="Social Media Management">Brand Command (Social Media Management)</option>
                    <option value="Content Writing">Narrative Architecture (Content Writing)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-400 mb-2 font-bold">What do you want to build?</label>
                  <textarea 
                    name="message" 
                    rows={4} 
                    required 
                    value={formData.message} 
                    onChange={handleFormChange}
                    placeholder="Describe your project goals, timeline, and vision..." 
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#FFDE59] transition-colors text-sm"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 rounded-xl bg-[#FFDE59] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors shadow-lg shadow-[#FFDE59]/10"
                >
                  Send Project Inquiry ↗
                </button>

                {formStatus && (
                  <p className="text-xs text-[#FFDE59] text-center uppercase tracking-widest">{formStatus}</p>
                )}
              </form>
            </div>

          </div>
        </div>

        <div className="max-w-screen-xl mx-auto w-full pt-20 mt-20 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} Duohabitus. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#FFDE59] animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-[#F00000] animate-pulse delay-75"></div>
            <p className="text-white text-xs uppercase tracking-[0.3em] ml-2 font-bold">
              Two Minds. One Impact.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}