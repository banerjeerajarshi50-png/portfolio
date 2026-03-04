/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Linkedin, 
  Mail, 
  Instagram, 
  Globe, 
  Cpu, 
  Zap, 
  Users, 
  Trophy, 
  ChevronDown,
  ExternalLink
} from "lucide-react";

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`min-h-screen relative flex flex-col justify-center px-6 md:px-20 py-20 ${className}`}>
    {children}
  </section>
);

const ParallaxImage = ({ src, alt, speed = 0.1 }: { src: string; alt: string; speed?: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl aspect-video md:aspect-[21/9] w-full">
      <motion.img
        style={{ y }}
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-[120%] object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-brand-black/20" />
    </div>
  );
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="bg-brand-black selection:bg-brand-orange selection:text-brand-black">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-2 bg-brand-lime z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-40 mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-brand-lime font-display text-3xl tracking-tighter"
        >
          SA.
        </motion.div>
        <div className="flex gap-8">
          {["About", "Experience", "Connect"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ scale: 1.2, color: "#ADFF00" }}
              className="text-brand-white font-mono uppercase tracking-widest text-xs md:text-sm"
            >
              {item}
            </motion.a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="overflow-hidden bg-brand-black">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, skewX: -10 }}
            animate={{ opacity: 1, scale: 1, skewX: -10 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col"
          >
            <span className="font-mono text-brand-blue text-sm md:text-base mb-4 tracking-[0.5em] uppercase font-bold">
              Digital Strategist & Leader
            </span>
            <h1 
              className="font-display text-[18vw] leading-[0.8] tracking-tighter uppercase text-brand-white glitch"
              data-text="Shantanoo"
            >
              Shantanoo<br />
              <span className="text-stroke text-brand-pink glitch" data-text="Ahuja">Ahuja</span>
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-12 max-w-2xl"
          >
            <p className="text-xl md:text-3xl text-brand-white/80 leading-tight font-bold">
              Crafting <span className="text-brand-lime">digital futures</span> through strategic thinking and technological innovation. 
              Currently shaping the next era of digital strategy at <span className="text-brand-blue">Jai Hind College</span>.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <motion.div 
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1],
            borderColor: ["#ADFF00", "#FF00E5", "#00F0FF", "#ADFF00"]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -right-20 -top-20 w-[70vw] h-[70vw] border-2 border-brand-lime rounded-full pointer-events-none opacity-20"
        />
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-brand-lime w-10 h-10" />
        </div>
      </Section>

      {/* About / Education Section */}
      <Section id="about" className="bg-brand-lime text-brand-black">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h2 
              whileInView={{ opacity: 1, x: 0, skewX: -10 }}
              initial={{ opacity: 0, x: -100, skewX: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="font-display text-8xl md:text-[12rem] uppercase leading-none mb-8 italic"
            >
              The<br />Journey
            </motion.h2>
            <div className="space-y-6 text-xl md:text-3xl font-bold leading-tight">
              <p>
                Studying at <span className="bg-brand-black text-brand-lime px-2">Jai Hind College</span>, I am pursuing a Bachelor's in 
                <span className="underline decoration-brand-pink decoration-4"> Digital Strategy</span>.
              </p>
              <p>
                Leading with <span className="text-brand-pink">purpose</span> in the digital world.
              </p>
            </div>
          </div>
          <div className="relative perspective-1000">
            <motion.div
              whileHover={{ rotateY: 15, rotateX: -10, scale: 1.05 }}
              className="preserve-3d transition-transform duration-500"
            >
              <ParallaxImage 
                src="https://i.ibb.co/ZzYhMJ64/Whats-App-Image-2025-09-17-at-11-23-59-PM-1.jpg" 
                alt="Shantanoo Ahuja" 
              />
            </motion.div>
            <motion.div 
              whileInView={{ scale: [0, 1], rotate: [0, -10] }}
              className="absolute -bottom-10 -right-10 bg-brand-pink p-10 rounded-full text-brand-white hidden md:block shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="font-display text-5xl">JHC '26</div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Roles / Experience Section */}
      <Section id="experience" className="bg-brand-black">
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <h2 className="font-display text-7xl md:text-9xl uppercase text-stroke text-brand-blue/50 mb-4">Leadership</h2>
            <h3 className="font-display text-6xl md:text-8xl uppercase text-brand-pink">Digital Nexus</h3>
          </div>
          <div className="font-mono text-brand-lime text-xl animate-pulse">
            [ STATUS: ACTIVE ]
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "President",
              org: "Digital Nexus",
              desc: "Leading a community of digital enthusiasts, fostering innovation and strategic growth.",
              icon: <Users className="w-12 h-12" />,
              color: "brand-blue"
            },
            {
              title: "Digital Strategist",
              org: "Freelance",
              desc: "Consulting for brands to optimize their digital presence and market positioning.",
              icon: <Zap className="w-12 h-12" />,
              color: "brand-pink"
            },
            {
              title: "Innovator",
              org: "Tech Projects",
              desc: "Exploring the intersection of AI, Web3, and human-centric design.",
              icon: <Cpu className="w-12 h-12" />,
              color: "brand-lime"
            }
          ].map((role, i) => (
            <motion.div
              key={i}
              whileHover={{ 
                scale: 1.05, 
                rotate: i % 2 === 0 ? 2 : -2,
                boxShadow: `15px 15px 0px 0px var(--color-${role.color})`
              }}
              className={`p-10 border-4 border-brand-white rounded-none bg-transparent transition-all group cursor-none`}
            >
              <div className={`text-${role.color} mb-8 group-hover:scale-125 transition-transform duration-500`}>
                {role.icon}
              </div>
              <h4 className="font-display text-4xl uppercase mb-4">{role.title}</h4>
              <div className={`font-mono text-${role.color} text-sm uppercase tracking-widest mb-6 font-bold`}>{role.org}</div>
              <p className="text-brand-white/70 text-lg">{role.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Featured Video Section */}
      <Section className="bg-brand-black overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <motion.h2 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -50 }}
              className="font-display text-7xl md:text-9xl uppercase text-brand-lime mb-8"
            >
              Digital<br /><span className="text-stroke text-brand-blue">Pulse</span>
            </motion.h2>
            <p className="text-xl md:text-2xl text-brand-white/70 font-bold leading-tight mb-8">
              Capturing the essence of digital strategy and leadership in real-time. 
              Check out my latest insights and community highlights.
            </p>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="inline-block p-4 border-2 border-brand-pink text-brand-pink font-mono uppercase tracking-widest font-bold"
            >
              Watch Now →
            </motion.div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            <motion.div 
              whileInView={{ scale: [0.9, 1], rotate: [5, 0] }}
              className="relative w-full max-w-[350px] aspect-[9/16] border-8 border-brand-lime shadow-[20px_20px_0px_0px_rgba(255,0,229,1)]"
            >
              <iframe
                src="https://www.youtube.com/embed/ybsmyY6jSuI"
                title="Shantanoo Ahuja - Digital Nexus"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Visual Showcase */}
      <section className="py-20 px-6 md:px-20 overflow-hidden bg-brand-pink">
        <motion.div 
          style={{ x: useTransform(scrollYProgress, [0.5, 1], ["0%", "-30%"]) }}
          className="flex gap-12 whitespace-nowrap"
        >
          <div className="min-w-[50vw] h-[70vh] rounded-none border-8 border-brand-black overflow-hidden relative group">
            <img 
              src="https://i.ibb.co/ZzYhMJ64/Whats-App-Image-2025-09-17-at-11-23-59-PM-1.jpg" 
              alt="Shantanoo Ahuja" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-125 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-blue/20 mix-blend-overlay" />
            <div className="absolute bottom-10 left-10 bg-brand-black p-6">
              <div className="font-display text-6xl uppercase text-brand-lime">Shantanoo</div>
              <div className="font-mono text-sm uppercase tracking-widest text-brand-white">Digital Leader</div>
            </div>
          </div>
          {[2, 3, 4, 5].map((i) => (
            <div key={i} className="min-w-[50vw] h-[70vh] rounded-none border-8 border-brand-black overflow-hidden relative group">
              <img 
                src={`https://picsum.photos/seed/digital${i}/1200/800`} 
                alt="Project" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-125 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-pink/20 mix-blend-overlay" />
              <div className="absolute bottom-10 left-10 bg-brand-black p-6">
                <div className="font-display text-6xl uppercase text-brand-blue">Project 0{i}</div>
                <div className="font-mono text-sm uppercase tracking-widest text-brand-white">Strategic Design</div>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Connect Section */}
      <Section id="connect" className="items-center text-center bg-brand-blue text-brand-black">
        <motion.div
          whileInView={{ scale: [0.5, 1], rotate: [5, 0] }}
          className="max-w-6xl"
        >
          <h2 className="font-display text-[15vw] leading-none uppercase mb-12 glitch" data-text="LET'S BUILD">
            Let's <span className="text-brand-pink italic">Build</span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-16 mb-24">
            {[
              { icon: <Linkedin />, label: "LinkedIn", href: "#", color: "brand-black" },
              { icon: <Instagram />, label: "Instagram", href: "#", color: "brand-pink" },
              { icon: <Mail />, label: "Email", href: "mailto:hello@shantanoo.com", color: "brand-lime" },
              { icon: <Globe />, label: "Website", href: "#", color: "brand-black" }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="flex flex-col items-center gap-6 text-brand-black transition-all"
              >
                <div className={`p-10 border-4 border-brand-black rounded-none bg-transparent hover:bg-brand-black hover:text-brand-white transition-colors`}>
                  {social.icon}
                </div>
                <span className="font-mono text-sm uppercase tracking-[0.5em] font-bold">{social.label}</span>
              </motion.a>
            ))}
          </div>

          <div className="pt-20 border-t-4 border-brand-black w-full flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="font-mono text-sm text-brand-black uppercase tracking-[0.5em] font-bold">
              © 2026 Shantanoo Ahuja — NO LIMITS
            </div>
            <div className="flex gap-12">
              <a href="#" className="text-sm font-mono uppercase tracking-widest text-brand-black hover:underline decoration-brand-pink decoration-4">Privacy</a>
              <a href="#" className="text-sm font-mono uppercase tracking-widest text-brand-black hover:underline decoration-brand-pink decoration-4">Terms</a>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Custom Cursor */}
      <CustomCursor />
    </div>
  );
}

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "A" || target.tagName === "BUTTON" || target.closest(".group")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full border-4 border-brand-lime pointer-events-none z-[100] mix-blend-difference hidden md:block"
        animate={{
          x: mousePos.x - 24,
          y: mousePos.y - 24,
          scale: isHovering ? 2 : 1,
          backgroundColor: isHovering ? "rgba(173, 255, 0, 0.3)" : "rgba(173, 255, 0, 0)"
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-brand-pink rounded-full pointer-events-none z-[101] hidden md:block"
        animate={{
          x: mousePos.x - 4,
          y: mousePos.y - 4,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 50 }}
      />
    </>
  );
};
