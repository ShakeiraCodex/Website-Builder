import React, { useRef, useState, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useInView } from 'motion/react';
import { 
  ArrowRight, 
  Zap, 
  Target, 
  ChevronRight, 
  Star, 
  Menu, 
  X,
  Globe,
  Layout,
  Sparkles,
  Rocket,
  Compass,
  Eye
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const StarsBackground = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 1,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  return (
    <div className="stars-container">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="star"
          style={{
            width: star.size,
            height: star.size,
            top: star.top,
            left: star.left,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

const ParallaxText = ({ children, baseVelocity = 100 }: { children: string, baseVelocity?: number }) => {
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 1000], [0, baseVelocity]);
  
  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap py-4">
      <motion.div style={{ x }} className="flex flex-nowrap gap-8 text-8xl md:text-[12rem] font-display font-black uppercase opacity-[0.03] select-none">
        <span>{children} </span>
        <span>{children} </span>
        <span>{children} </span>
        <span>{children} </span>
      </motion.div>
    </div>
  );
};

const CosmicSphere = ({ size = 300, color = "#F27D26", top = "20%", left = "10%" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ 
        width: size, 
        height: size, 
        top, 
        left, 
        rotate, 
        scale, 
        opacity,
        background: `radial-gradient(circle at 30% 30%, ${color}, transparent)`,
        boxShadow: `0 0 60px ${color}33`
      }}
      className="absolute rounded-full blur-[2px] z-0 pointer-events-none"
    />
  );
};

const TextMask = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className={cn("relative overflow-hidden inline-block", className)}>
      <h2 className="text-white mix-blend-difference">
        {children}
      </h2>
      <motion.div 
        initial={{ x: "-100%" }}
        whileInView={{ x: "100%" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="absolute inset-0 bg-brand-accent mix-blend-overlay"
      />
    </div>
  );
};

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="min-w-[350px] md:min-w-[600px] snap-start group"
    >
      <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-8 shadow-2xl">
        <img 
          src={`https://picsum.photos/seed/${project.img}/1200/800`} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="space-y-4"
          >
            <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">{project.category}</span>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white">{project.title}</h3>
            <button className="bg-white text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-brand-accent hover:text-white transition-all">
              Explore Case Study <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(heroScroll, [0, 1], [0, 200]);
  const opacity = useTransform(heroScroll, [0, 0.5], [1, 0]);
  const scale = useTransform(heroScroll, [0, 1], [1, 0.8]);

  return (
    <div ref={containerRef} className="relative bg-brand-black text-white selection:bg-brand-accent selection:text-white">
      <StarsBackground />
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-accent z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <motion.div 
            whileHover={{ rotate: 180 }}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center"
          >
            <span className="text-black font-extrabold text-xl tracking-tighter">ATA</span>
          </motion.div>
          <span className="font-display font-bold text-xl tracking-tight text-white">STUDIO</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-xs uppercase tracking-[0.2em]">
          <a href="#work" className="hover:text-brand-accent transition-colors text-white">Work</a>
          <a href="#about" className="hover:text-brand-accent transition-colors text-white">About</a>
          <a href="#services" className="hover:text-brand-accent transition-colors text-white">Services</a>
          <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-brand-accent hover:text-white transition-all hover:scale-105">
            Launch Project
          </button>
        </div>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-white"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-brand-black/95 backdrop-blur-xl text-white flex flex-col items-center justify-center gap-8 text-4xl font-display font-bold"
          >
            <a href="#work" onClick={() => setIsMenuOpen(false)}>Work</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
            <button className="bg-brand-accent text-white px-10 py-5 rounded-full mt-4 text-xl">
              Launch Project
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        <CosmicSphere size={400} color="#F27D26" top="10%" left="70%" />
        <CosmicSphere size={200} color="#594C86" top="60%" left="5%" />
        
        <motion.div 
          style={{ y: y1, opacity, scale }}
          className="relative z-10 text-center max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-accent text-xs font-bold uppercase tracking-[0.3em] mb-8 backdrop-blur-sm">
              <Rocket className="w-3 h-3" /> Mission: Conversion
            </span>
            <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-display font-black tracking-tighter leading-[0.8] mb-12">
              BUILT <br />
              <span className="text-transparent stroke-text italic font-serif font-normal" style={{ WebkitTextStroke: "1px white" }}>BEYOND</span> <br />
              TEMPLATES.
            </h1>
            <p className="text-xl md:text-3xl text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed mb-16">
              We engineer high-performance digital vessels that turn casual viewers into loyal buyers.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="group bg-brand-accent text-white px-12 py-6 rounded-full font-extrabold text-xl flex items-center gap-3 hover:bg-white hover:text-black transition-all hover:scale-105 shadow-[0_0_40px_rgba(242,125,38,0.3)]">
                Explore Our Work
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="px-12 py-6 rounded-full font-bold text-xl border border-white/20 hover:bg-white/5 transition-all backdrop-blur-sm">
                The ATA Process
              </button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-zinc-500"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-black">Ignite Scroll</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-16 bg-gradient-to-b from-brand-accent to-transparent" 
          />
        </motion.div>
      </section>

      {/* Belief Section - Immersive Storytelling */}
      <section id="about" className="relative py-40 px-6 bg-brand-black overflow-hidden">
        <ParallaxText baseVelocity={-5}>ALLERGIC TO AVERAGE</ParallaxText>
        <CosmicSphere size={500} color="#345C59" top="30%" left="60%" />
        
        <div className="max-w-7xl mx-auto relative z-10 mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="space-y-10"
            >
              <TextMask className="text-5xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter">
                WE’RE <br />
                <span className="text-brand-accent">ALLERGIC</span> <br />
                TO AVERAGE.
              </TextMask>
              <div className="space-y-8 text-zinc-400 text-xl leading-relaxed font-light">
                <p>
                  In a universe of cookie-cutter templates, we are the anomaly. We believe your digital presence shouldn't just exist—it should dominate.
                </p>
                <div className="p-8 glass-card rounded-3xl border-l-4 border-brand-accent">
                  <p className="text-white font-medium text-2xl italic">
                    "Average is the silent killer of conversion. We build websites that demand attention and force engagement."
                  </p>
                </div>
                <p>
                  Every pixel is a strategic decision. Every animation is a psychological trigger. We don't just design; we engineer high-performance sales machines that work while you sleep.
                </p>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-4 text-brand-accent font-black uppercase tracking-widest text-sm group"
              >
                Learn our philosophy <div className="w-12 h-px bg-brand-accent group-hover:w-20 transition-all" />
              </motion.button>
            </motion.div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="aspect-[4/5] rounded-[3rem] overflow-hidden relative z-10 shadow-[0_0_100px_rgba(242,125,38,0.1)]"
              >
                <img 
                  src="https://picsum.photos/seed/agency_cosmic/1000/1250" 
                  alt="Creative Process" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay" />
              </motion.div>
              
              {/* Floating Badge */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-12 -right-12 w-48 h-48 z-20"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                  <text className="text-[8px] font-black uppercase fill-brand-accent tracking-[2px]">
                    <textPath xlinkHref="#circlePath">
                      • Engineered for Conversion • Built beyond templates •
                    </textPath>
                  </text>
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Immersive Journey */}
      <section id="services" className="py-40 px-6 bg-zinc-900/30 relative overflow-hidden">
        <CosmicSphere size={300} color="#594C86" top="-10%" left="20%" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
            <div className="max-w-2xl">
              <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-xs mb-6 block">Our Arsenal</span>
              <TextMask className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-none">CAPABILITIES.</TextMask>
            </div>
            <p className="text-zinc-500 text-xl max-w-xs font-light">
              Specialized tools for high-growth brands ready to scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Layout className="w-10 h-10" />,
                title: "Bespoke Design",
                desc: "Custom-crafted interfaces that reflect your brand's soul and stand out in a sea of sameness.",
                color: "from-brand-accent/20"
              },
              {
                icon: <Target className="w-10 h-10" />,
                title: "Conversion Strategy",
                desc: "Data-driven layouts designed to guide users seamlessly from curiosity to checkout.",
                color: "from-cosmic-purple/20"
              },
              {
                icon: <Zap className="w-10 h-10" />,
                title: "Performance First",
                desc: "Lightning-fast load times and flawless mobile experiences that keep users engaged.",
                color: "from-cosmic-teal/20"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className={cn(
                  "group relative p-12 rounded-[2.5rem] glass-card overflow-hidden transition-all duration-500 hover:-translate-y-4",
                  "hover:shadow-[0_20px_80px_rgba(0,0,0,0.4)]"
                )}
              >
                <div className={cn("absolute inset-0 bg-gradient-to-br to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500", feature.color)} />
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-brand-accent group-hover:text-white transition-all duration-500 group-hover:rotate-12">
                    {feature.icon}
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-6">{feature.title}</h3>
                  <p className="text-zinc-400 text-lg leading-relaxed font-light">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-40 bg-brand-black overflow-hidden relative">
        <ParallaxText baseVelocity={5}>ENGINEERED FOR CONVERSION</ParallaxText>
        <div className="px-6 mb-24 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-baseline gap-4 relative z-10">
          <div>
            <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-xs mb-4 block">The Portfolio</span>
            <TextMask className="text-6xl md:text-9xl font-display font-black tracking-tighter">SELECTED.</TextMask>
          </div>
          <motion.button 
            whileHover={{ x: 10 }}
            className="flex items-center gap-3 font-black text-zinc-500 hover:text-white transition-colors uppercase tracking-widest text-xs"
          >
            View All Expeditions <ChevronRight className="w-5 h-5 text-brand-accent" />
          </motion.button>
        </div>

        <div className="flex gap-12 px-6 overflow-x-auto pb-20 no-scrollbar snap-x cursor-grab active:cursor-grabbing relative z-10">
          {[
            { title: "Lumina Tech", category: "SaaS", img: "cosmic1" },
            { title: "Vanguard Estate", category: "Real Estate", img: "cosmic2" },
            { title: "Aura Wellness", category: "E-commerce", img: "cosmic3" },
            { title: "Nexus Capital", category: "Fintech", img: "cosmic4" },
            { title: "Stellar Labs", category: "AI Research", img: "cosmic5" }
          ].map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
        
        <CosmicSphere size={600} color="#345C59" top="50%" left="-10%" />
        <CosmicSphere size={400} color="#F27D26" top="10%" left="80%" />
      </section>

      {/* Cosmic Journey Section */}
      <section className="relative h-[200vh] bg-brand-black overflow-hidden">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <motion.div
            style={{ 
              scale: useTransform(scrollYProgress, [0.6, 0.8], [1, 15]), 
              opacity: useTransform(scrollYProgress, [0.75, 0.8], [1, 0]) 
            }}
            className="relative z-10 text-center"
          >
            <h2 className="text-5xl md:text-8xl font-display font-black tracking-tighter">
              BEYOND THE <br />
              <span className="text-brand-accent">HORIZON.</span>
            </h2>
          </motion.div>
          
          {/* Parallax Floating Elements */}
          <motion.div 
            style={{ 
              y: useTransform(scrollYProgress, [0.6, 0.9], [0, -500]),
              x: useTransform(scrollYProgress, [0.6, 0.9], [0, 200]),
              scale: useTransform(scrollYProgress, [0.6, 0.9], [1, 2])
            }}
            className="absolute top-1/4 left-1/4 w-32 h-32 bg-brand-accent/40 rounded-full blur-2xl"
          />
          <motion.div 
            style={{ 
              y: useTransform(scrollYProgress, [0.6, 0.9], [0, 500]),
              x: useTransform(scrollYProgress, [0.6, 0.9], [0, -300]),
              scale: useTransform(scrollYProgress, [0.6, 0.9], [1, 3])
            }}
            className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-cosmic-purple/40 rounded-full blur-3xl"
          />
        </div>
      </section>

      {/* Social Proof - Immersive Testimonial */}
      <section className="py-40 px-6 bg-brand-black relative overflow-hidden">
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="w-[800px] h-[800px] border border-white/10 rounded-full flex items-center justify-center"
          >
            <div className="w-[600px] h-[600px] border border-white/10 rounded-full flex items-center justify-center">
              <div className="w-[400px] h-[400px] border border-white/10 rounded-full" />
            </div>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="flex justify-center gap-2 mb-12">
            {[1, 2, 3, 4, 5].map(s => (
              <motion.div
                key={s}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: s * 0.1 }}
              >
                <Star className="w-8 h-8 fill-brand-accent text-brand-accent" />
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-3xl md:text-6xl font-serif italic leading-[1.1] mb-16 tracking-tight">
              "ATA Studio didn't just build us a website; they built us a growth engine. Our conversion rate increased by 140% within the first month."
            </p>
            <div className="flex flex-col items-center">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="w-24 h-24 rounded-full overflow-hidden mb-6 border-4 border-brand-accent shadow-[0_0_30px_rgba(242,125,38,0.4)]"
              >
                <img src="https://picsum.photos/seed/sarah/200/200" alt="Client" referrerPolicy="no-referrer" />
              </motion.div>
              <h4 className="font-display font-black text-3xl uppercase tracking-tighter text-white">Sarah Jenkins</h4>
              <p className="text-brand-accent text-sm font-black uppercase tracking-[0.4em] mt-2">CEO, Lumina Tech</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - The Wormhole */}
      <section className="py-40 px-6 bg-brand-accent relative overflow-hidden group">
        <div className="absolute inset-0 bg-brand-black opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-7xl md:text-9xl lg:text-[14rem] font-display font-black text-white tracking-tighter leading-[0.75] mb-16">
              READY TO <br />
              <span className="text-brand-black">CONVERT?</span>
            </h2>
            <button className="bg-brand-black text-white px-16 py-8 rounded-full font-black text-2xl hover:bg-white hover:text-black transition-all shadow-[0_20px_60px_rgba(0,0,0,0.4)] hover:scale-110 active:scale-95">
              Initiate Launch
            </button>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-0 w-64 h-px bg-white/40 rotate-45" 
          />
          <motion.div 
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1 }}
            className="absolute top-3/4 left-0 w-96 h-px bg-white/20 -rotate-12" 
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-black text-white py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
            <div className="col-span-1 md:col-span-2 space-y-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black font-black text-2xl tracking-tighter">ATA</span>
                </div>
                <span className="font-display font-black text-2xl tracking-tight text-white">STUDIO</span>
              </div>
              <p className="text-zinc-500 max-w-md text-2xl font-light leading-relaxed">
                High-conversion web design for brands that refuse to settle for average. Engineered in the void, delivered to your screen.
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all cursor-pointer">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all cursor-pointer">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all cursor-pointer">
                  <Eye className="w-5 h-5" />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-black uppercase tracking-[0.3em] text-xs mb-10 text-brand-accent">Navigation</h4>
              <ul className="space-y-6 text-xl font-light">
                <li><a href="#work" className="hover:text-brand-accent transition-colors text-white">The Work</a></li>
                <li><a href="#about" className="hover:text-brand-accent transition-colors text-white">Our Belief</a></li>
                <li><a href="#services" className="hover:text-brand-accent transition-colors text-white">Capabilities</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors text-white">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black uppercase tracking-[0.3em] text-xs mb-10 text-brand-accent">Orbit</h4>
              <ul className="space-y-6 text-xl font-light">
                <li><a href="#" className="hover:text-brand-accent transition-colors text-white">Twitter</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors text-white">Instagram</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors text-white">LinkedIn</a></li>
                <li><a href="#" className="hover:text-brand-accent transition-colors text-white">Dribbble</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-zinc-600 text-sm font-medium uppercase tracking-widest">&copy; 2024 ATA Studio. All systems operational.</p>
            <div className="flex gap-12 text-zinc-600 text-sm font-medium uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Privacy Protocol</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky CTA */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2 }}
        className="fixed bottom-10 right-10 z-50 hidden md:block"
      >
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="bg-brand-accent text-white p-6 rounded-full shadow-[0_0_50px_rgba(242,125,38,0.5)] transition-all group relative overflow-hidden"
        >
          <Sparkles className="w-8 h-8 relative z-10" />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-white rounded-full" 
          />
        </motion.button>
      </motion.div>
    </div>
  );
}
