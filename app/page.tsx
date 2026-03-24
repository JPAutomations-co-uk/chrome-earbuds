"use client";

import { motion, useInView, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect, type MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import {
  ArrowRight, Shield, Headphones, Volume2,
  Zap, ChevronDown, Star, Check,
  Music, Waves, Cable, Gem, Play,
} from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

/* ─── DEMO IMAGES (Unsplash) ─── */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=800&q=80&auto=format",
  product: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80&auto=format",
  lifestyle1: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80&auto=format",
  lifestyle2: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80&auto=format",
  lifestyle3: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=600&q=80&auto=format",
  closeup: "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=800&q=80&auto=format",
  box: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80&auto=format",
  cta: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80&auto=format",
};

/* ─── DATA ─── */
const BADGE_CLAIMS = ["Hi-Fi Audio", "Chrome Finish", "Zero Latency", "Universal 3.5mm"];
const TRUST_ITEMS = ["Studio-Grade", "Zero Latency", "Tangle-Free", "1 Year Warranty"];

const SOUND_STAGES = [
  { period: "Unbox", desc: "Premium chrome finish catches the light" },
  { period: "Plug In", desc: "Universal 3.5mm — no pairing, no charging" },
  { period: "First Listen", desc: "10mm drivers deliver instant clarity" },
  { period: "Deep Bass", desc: "Tuned low-end that hits without distortion" },
  { period: "All Day", desc: "No batteries to die — listen as long as you want" },
  { period: "Your Sound", desc: "Every genre, every mood, exactly as the artist intended" },
];

const PAIN_POINTS = [
  { icon: Zap, title: "Dead Batteries", desc: "Wireless earbuds die mid-commute, mid-workout, mid-song. Always at the worst possible moment." },
  { icon: Waves, title: "Audio Lag", desc: "Bluetooth delay ruins videos, games, and calls. Your lips move but the sound hasn't caught up." },
  { icon: Volume2, title: "Compressed Sound", desc: "Wireless codecs strip out frequencies. You're hearing a photocopy of the music, not the original." },
  { icon: Cable, title: "Pairing Nightmares", desc: "\"Searching for device...\" — then it connects to your laptop instead. Every. Single. Time." },
];

const SPECS = [
  { icon: Headphones, name: "10mm Dynamic Drivers", badge: "Hi-Fi", detail: "Neodymium magnets deliver rich, full-range sound from 20Hz to 20kHz" },
  { icon: Shield, name: "Chrome Alloy Housing", badge: "Premium build", detail: "CNC-machined metal body — not plastic. Built to last years, not months" },
  { icon: Cable, name: "Braided OFC Cable", badge: "Tangle-free", detail: "1.2m oxygen-free copper cable with braided nylon jacket. No knots, no signal loss" },
  { icon: Gem, name: "Memory Foam Tips", badge: "Perfect seal", detail: "3 sizes of memory foam ear tips for noise isolation and all-day comfort" },
];

const TESTIMONIALS = [
  { quote: "I went back to wired after years of AirPods. The sound difference is night and day — and I never have to charge them.", name: "James K.", age: 28, location: "London", stars: 5 },
  { quote: "The chrome finish is gorgeous. People actually stop me to ask what earbuds I'm wearing. Sound quality is insane for the price.", name: "Sophie L.", age: 24, location: "Manchester", stars: 5 },
  { quote: "As a producer, I need accurate sound. These deliver flat, honest audio that I trust for mixing on the go.", name: "Marcus D.", age: 31, location: "Bristol", stars: 5 },
];

const FAQS = [
  { q: "Will these work with my phone?", a: "If your device has a 3.5mm headphone jack, yes — plug and play. For newer phones without a jack, use a USB-C to 3.5mm adapter (not included). Works with laptops, tablets, gaming consoles, and DAPs too." },
  { q: "How do they compare to wireless earbuds?", a: "Wired earbuds deliver uncompressed audio with zero latency. No Bluetooth codec compression, no battery anxiety, no pairing issues. If sound quality matters to you, wired wins every time." },
  { q: "Are they comfortable for long listening sessions?", a: "Yes. The memory foam tips conform to your ear canal, creating a comfortable seal. The chrome housing is lightweight at just 14g per earbud. Most users wear them 4-6 hours without fatigue." },
  { q: "What's included in the box?", a: "ChromeWire earbuds, 3 pairs of memory foam tips (S/M/L), a chrome carrying case, and a 1.2m braided cable with inline mic and controls." },
];

/* ─── ANIMATED SOUND WAVE VISUALISER ─── */
function SoundWaveVisualiser({ className = "" }: { className?: string }) {
  const bars = 40;
  return (
    <div className={`flex items-end justify-center gap-[2px] h-16 ${className}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-t from-zinc-600 to-zinc-300"
          animate={{
            height: [
              `${12 + Math.random() * 20}px`,
              `${30 + Math.random() * 34}px`,
              `${8 + Math.random() * 24}px`,
              `${20 + Math.random() * 40}px`,
              `${12 + Math.random() * 20}px`,
            ],
          }}
          transition={{
            duration: 1.5 + Math.random() * 1,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.04,
          }}
        />
      ))}
    </div>
  );
}

/* ─── CHROME PARTICLE FIELD ─── */
function ParticleField() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1 + Math.random() * 2,
    duration: 4 + Math.random() * 8,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{
            opacity: [0, 0.4, 0],
            y: [0, -60, -120],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

/* ─── FLOATING ORBS (enhanced) ─── */
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        animate={{ y: [0, -40, 0], x: [0, 20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-[#C0C0C0] rounded-full opacity-[0.04] blur-[120px] will-change-transform"
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -25, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 -right-32 w-[550px] h-[550px] bg-[#E4E4E7] rounded-full opacity-[0.05] blur-[140px] will-change-transform"
      />
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, 30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-10 left-1/4 w-96 h-96 bg-[#A1A1AA] rounded-full opacity-[0.04] blur-[100px] will-change-transform"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-2/3 left-1/2 w-72 h-72 bg-white rounded-full opacity-[0.02] blur-[80px] will-change-transform"
      />
    </div>
  );
}

/* ─── PULSING BADGE ─── */
function PulsingBadge() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setIdx((prev) => (prev + 1) % BADGE_CLAIMS.length), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-6">
      <div className="relative">
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--chrome)]" />
        <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[var(--chrome)] animate-ping" />
      </div>
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="text-[11px] font-medium text-[var(--chrome)] tracking-wide font-mono"
        >
          {BADGE_CLAIMS[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/* ─── 3D TILT CARD ─── */
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  function handleMouse(e: ReactMouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── HERO PRODUCT IMAGE (with parallax + glow) ─── */
function HeroProduct() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <div ref={ref} className="relative">
      {/* Glow ring */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-zinc-400/20 via-transparent to-zinc-600/20 blur-xl"
      />
      <TiltCard className="relative perspective-1000">
        <motion.div
          style={{ y, rotate }}
          className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-gradient-to-br from-zinc-900 to-black"
        >
          {/* Animated chrome shine */}
          <motion.div
            className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent -skew-x-12 pointer-events-none"
            animate={{ x: ["-150%", "250%"] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
          />
          {/* Radial glow behind product */}
          <div className="absolute inset-0 z-10 bg-radial-gradient pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0%, transparent 70%)" }} />
          <Image
            src={IMAGES.hero}
            alt="ChromeWire Premium Earbuds"
            width={800}
            height={600}
            className="relative z-10 w-full aspect-[4/3] object-cover"
            priority
          />
          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent z-20" />
          {/* Floating price badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
            className="absolute bottom-4 right-4 z-30 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2"
          >
            <span className="text-[10px] text-zinc-400 block">From</span>
            <span className="text-xl font-bold font-display bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">£29.99</span>
          </motion.div>
        </motion.div>
      </TiltCard>
    </div>
  );
}

/* ─── SOUND JOURNEY TIMELINE ─── */
function SoundTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActiveIdx((prev) => (prev + 1) % SOUND_STAGES.length), 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-[var(--bg-card)] shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="relative">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--chrome)]" />
          <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[var(--chrome)] animate-ping" />
        </div>
        <span className="text-[10px] font-mono text-txt-tertiary tracking-wider uppercase">The Experience</span>
        <span className="text-[10px] font-mono text-txt-tertiary ml-auto">6 stages</span>
      </div>

      <div className="p-1.5 space-y-0.5">
        {SOUND_STAGES.map((stage, i) => (
          <motion.div
            key={stage.period}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.12, duration: 0.4, ease }}
            onClick={() => setActiveIdx(i)}
            className={`flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer transition-all duration-300 ${
              activeIdx === i
                ? "bg-white/[0.05] border-l-2 border-l-[var(--chrome)]"
                : "border-l-2 border-l-transparent hover:bg-white/[0.02]"
            }`}
          >
            <div className="flex-1 min-w-0">
              <p className={`text-[12px] font-semibold transition-colors duration-300 ${
                activeIdx === i ? "text-[var(--chrome-bright)]" : "text-txt-primary"
              }`}>
                {stage.period}
              </p>
              <p className="text-[11px] text-txt-secondary mt-0.5">{stage.desc}</p>
            </div>
            {activeIdx === i && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                className="shrink-0 flex items-center gap-1 text-[8px] text-[var(--chrome)] bg-white/[0.06] px-1.5 py-0.5 rounded"
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                </motion.div>
                <span>Active</span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Mini sound wave at bottom */}
      <div className="px-4 py-3 border-t border-white/[0.04]">
        <SoundWaveVisualiser className="h-8" />
      </div>
    </div>
  );
}

/* ─── SCROLL PROGRESS BAR ─── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-zinc-500 via-white to-zinc-500 z-[60] origin-left"
    />
  );
}

/* ─── MAGNETIC BUTTON ─── */
function MagneticButton({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  function handleMouse(e: ReactMouseEvent<HTMLButtonElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.15);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.15);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/* ─── LIFESTYLE GALLERY ─── */
function LifestyleGallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const images = [
    { src: IMAGES.lifestyle1, label: "Studio Quality", delay: 0 },
    { src: IMAGES.lifestyle2, label: "On The Move", delay: 0.15 },
    { src: IMAGES.lifestyle3, label: "All Day Comfort", delay: 0.3 },
  ];

  return (
    <div ref={ref} className="grid grid-cols-3 gap-3 sm:gap-5">
      {images.map((img, i) => (
        <motion.div
          key={img.label}
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: img.delay, duration: 0.7, ease }}
          className="group relative"
        >
          <TiltCard className="perspective-1000">
            <div className="relative rounded-xl overflow-hidden border border-white/[0.06]">
              <motion.div
                className="absolute inset-0 z-10 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -skew-x-12 pointer-events-none"
                initial={{ x: "-150%" }}
                whileHover={{ x: "250%" }}
                transition={{ duration: 0.8 }}
              />
              <Image
                src={img.src}
                alt={img.label}
                width={400}
                height={500}
                className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: img.delay + 0.4, duration: 0.4 }}
                className="absolute bottom-3 left-3 z-20"
              >
                <span className="text-[10px] font-mono text-zinc-400 tracking-wider uppercase">{img.label}</span>
              </motion.div>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  );
}

/* ─── ANIMATED COUNTER ─── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

/* ─── MAIN LANDING PAGE ─── */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-bg-primary overflow-hidden relative">
      <FloatingOrbs />
      <ParticleField />
      <ScrollProgress />

      {/* Chrome scan line */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent z-50 pointer-events-none"
        animate={{ y: ["-1px", "100vh"] }}
        transition={{ duration: 4, repeat: Infinity, repeatDelay: 8, ease: "linear" }}
      />

      {/* ─── NAV ─── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="relative z-10 flex items-center justify-between max-w-6xl mx-auto px-6 py-5"
      >
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-zinc-300 to-zinc-500 flex items-center justify-center shadow-lg shadow-white/5">
            <Headphones className="w-3.5 h-3.5 text-zinc-900" />
          </div>
          <span className="text-lg font-bold text-txt-primary font-display">ChromeWire</span>
        </motion.div>
        <div className="flex items-center gap-4">
          <a
            href="https://jpautomations.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-[11px] text-txt-tertiary hover:text-txt-secondary transition-colors"
          >
            <span className="opacity-60">by</span>
            <span className="font-medium">JP Automations</span>
          </a>
          <MagneticButton className="text-sm font-medium bg-gradient-to-r from-zinc-200 to-zinc-400 text-zinc-900 px-4 py-2 rounded-lg hover:from-zinc-100 hover:to-zinc-300 transition-all shadow-lg shadow-white/5">
            Shop Now
          </MagneticButton>
        </div>
      </motion.nav>

      {/* ─── HERO ─── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-8 sm:pt-12 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <PulsingBadge />

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-txt-primary leading-[1.1] tracking-tight">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="block"
              >
                Sound the way it was
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="block bg-gradient-to-r from-zinc-200 via-white to-zinc-400 bg-clip-text text-transparent"
              >
                meant to be heard.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-5 text-lg text-txt-secondary max-w-md leading-relaxed"
            >
              Chrome-finished wired earbuds with 10mm Hi-Fi drivers. No batteries. No latency. No compromise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-8 flex items-center gap-4"
            >
              <MagneticButton className="inline-flex items-center gap-2 bg-gradient-to-r from-zinc-200 to-zinc-400 text-zinc-900 px-6 py-3 rounded-xl text-sm font-semibold hover:from-zinc-100 hover:to-zinc-300 transition-all shadow-lg shadow-white/5 group">
                Get ChromeWire
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </MagneticButton>
              <span className="text-xs text-txt-tertiary">Free UK delivery</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-8 flex items-center gap-2 flex-wrap"
            >
              {TRUST_ITEMS.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.1, duration: 0.4, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.2)" }}
                  className="flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.08] rounded-md px-2.5 py-1.5 cursor-default"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--chrome)]" />
                  <span className="text-[11px] text-txt-secondary">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease }}
          >
            <HeroProduct />
          </motion.div>
        </div>
      </section>

      {/* ─── SOUND WAVE DIVIDER ─── */}
      <section className="relative z-10 py-6">
        <SoundWaveVisualiser className="max-w-4xl mx-auto px-6 h-12 opacity-40" />
      </section>

      {/* ─── SOCIAL PROOF TICKER ─── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] py-6 relative z-10 overflow-hidden">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-12 whitespace-nowrap"
        >
          {[...Array(3)].map((_, rep) => (
            <div key={rep} className="flex items-center gap-12">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map(n => (
                    <div key={n} className="w-7 h-7 rounded-full bg-gradient-to-br from-zinc-400 to-zinc-600 border-2 border-[var(--bg-primary)]" />
                  ))}
                </div>
                <span className="text-sm text-txt-secondary font-medium"><AnimatedCounter target={2847} suffix="+" /> happy listeners</span>
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(n => <Star key={n} className="w-4 h-4 fill-zinc-300 text-zinc-300" />)}
                <span className="text-sm text-txt-secondary ml-1">4.9/5 average</span>
              </div>
              <span className="text-sm text-txt-tertiary">Featured in TechRadar, What Hi-Fi?, T3</span>
              <span className="text-sm text-txt-tertiary">Free shipping on all UK orders</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ─── PAIN POINTS ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-txt-primary">
              Tired of <span className="bg-gradient-to-r from-zinc-300 to-zinc-500 bg-clip-text text-transparent">wireless problems?</span>
            </h2>
            <p className="text-txt-secondary mt-3 max-w-md mx-auto text-sm">Every wireless earbud owner knows these frustrations. There&apos;s a better way.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PAIN_POINTS.map((point, i) => {
              const Icon = point.icon;
              return (
                <TiltCard key={point.title} className="perspective-1000">
                  <motion.div
                    initial={{ opacity: 0, y: 30, rotateX: 10 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.6, ease }}
                    viewport={{ once: true }}
                    whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.15)" }}
                    className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-5 group transition-all h-full"
                  >
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[var(--chrome)] mb-3 group-hover:bg-white/[0.1] transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <h3 className="text-sm font-semibold text-txt-primary mb-1.5">{point.title}</h3>
                    <p className="text-[12px] text-txt-secondary leading-relaxed">{point.desc}</p>
                  </motion.div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── PRODUCT SHOWCASE + SPECS ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.06]">
                {/* Chrome reflection sweep */}
                <motion.div
                  className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -skew-x-12 pointer-events-none"
                  animate={{ x: ["-150%", "250%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
                />
                <Image
                  src={IMAGES.product}
                  alt="ChromeWire Close-up"
                  width={800}
                  height={600}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }}
                viewport={{ once: true }}
              >
                <span className="inline-block font-mono text-[11px] text-[var(--chrome-dark)] tracking-wider bg-white/[0.04] px-2 py-0.5 rounded mb-3">
                  What&apos;s Inside
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-txt-primary mb-6">
                  Engineered for{" "}
                  <span className="bg-gradient-to-r from-zinc-200 via-white to-zinc-400 bg-clip-text text-transparent">pure sound.</span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPECS.map((spec, i) => {
                  const Icon = spec.icon;
                  return (
                    <motion.div
                      key={spec.name}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease }}
                      viewport={{ once: true }}
                      whileHover={{ y: -2, scale: 1.02 }}
                      className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-4 hover:border-white/[0.12] transition-all cursor-default"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center"
                        >
                          <Icon className="w-3.5 h-3.5 text-[var(--chrome)]" />
                        </motion.div>
                        <span className="text-xs font-semibold text-txt-primary">{spec.name}</span>
                      </div>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[var(--chrome)] border border-white/[0.08]">
                        {spec.badge}
                      </span>
                      <p className="text-[11px] text-txt-secondary leading-relaxed mt-2">{spec.detail}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LIFESTYLE GALLERY ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-txt-primary">
              Made for{" "}
              <span className="bg-gradient-to-r from-zinc-200 via-white to-zinc-400 bg-clip-text text-transparent">every moment.</span>
            </h2>
          </motion.div>
          <LifestyleGallery />
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-txt-primary">
            Simple as{" "}
            <span className="bg-gradient-to-r from-zinc-200 via-white to-zinc-400 bg-clip-text text-transparent">1, 2, 3</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 relative">
          <div className="hidden sm:block absolute top-6 left-[16.66%] right-[16.66%] h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease }}
              viewport={{ once: true }}
              className="h-full bg-gradient-to-r from-white/15 via-white/5 to-white/15 origin-left"
            />
          </div>

          {[
            { n: "01", icon: Cable, title: "Plug In", desc: "3.5mm jack — universal fit. No Bluetooth, no pairing, no setup. Just plug and go.", img: IMAGES.closeup },
            { n: "02", icon: Music, title: "Press Play", desc: "10mm neodymium drivers fire up. Full-range Hi-Fi audio, zero compression, zero lag.", img: IMAGES.lifestyle2 },
            { n: "03", icon: Headphones, title: "Get Lost", desc: "Memory foam tips seal out the world. It's just you and the music, exactly as it was mixed.", img: IMAGES.lifestyle3 },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6, ease }}
              viewport={{ once: true }}
              className="relative text-center sm:text-left group"
            >
              {/* Step image */}
              <div className="relative rounded-xl overflow-hidden mb-4 border border-white/[0.06]">
                <Image
                  src={step.img}
                  alt={step.title}
                  width={400}
                  height={250}
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 200 }}
                  viewport={{ once: true }}
                  className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center"
                >
                  <span className="text-[11px] font-bold text-white font-mono">{step.n}</span>
                </motion.div>
              </div>

              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <step.icon className="w-5 h-5 text-[var(--chrome)]" />
                <h3 className="font-display text-xl font-bold text-txt-primary">{step.title}</h3>
              </div>
              <p className="text-sm text-txt-secondary mt-2 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] py-12 relative z-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {[
            { value: 10, suffix: "mm", label: "Driver Size" },
            { value: 20, suffix: "Hz–20kHz", label: "Frequency Range" },
            { value: 14, suffix: "g", label: "Per Earbud" },
            { value: 120, suffix: "cm", label: "Cable Length" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-zinc-200 via-white to-zinc-400 bg-clip-text text-transparent">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xs text-txt-tertiary mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── WHAT'S IN THE BOX ─── */}
      <section className="max-w-4xl mx-auto px-6 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          viewport={{ once: true }}
          className="bg-[var(--bg-card)] rounded-2xl border border-white/[0.06] shadow-2xl shadow-black/30 overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/30" />
            <span className="ml-3 text-[10px] text-txt-tertiary font-mono">chromewire.co.uk/whats-inside</span>
          </div>

          <div className="grid md:grid-cols-2">
            {/* Box image */}
            <div className="relative overflow-hidden">
              <Image
                src={IMAGES.box}
                alt="ChromeWire Packaging"
                width={600}
                height={500}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--bg-card)]" />
            </div>

            <div className="p-6">
              <h3 className="font-display text-lg font-bold text-txt-primary mb-4">What&apos;s in the box</h3>
              <div className="space-y-3">
                {[
                  { item: "ChromeWire Earbuds", detail: "Chrome alloy housing with 10mm drivers" },
                  { item: "Memory Foam Tips", detail: "3 sizes (S / M / L) for the perfect seal" },
                  { item: "Chrome Carry Case", detail: "Hard-shell case with magnetic closure" },
                  { item: "Braided Cable", detail: "1.2m OFC with inline mic & controls" },
                ].map((box, i) => (
                  <motion.div
                    key={box.item}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease }}
                    viewport={{ once: true }}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] cursor-default"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.1, type: "spring", stiffness: 300 }}
                      viewport={{ once: true }}
                      className="mt-0.5 shrink-0"
                    >
                      <Check className="w-4 h-4 text-[var(--chrome)]" />
                    </motion.div>
                    <div>
                      <p className="text-sm font-semibold text-txt-primary">{box.item}</p>
                      <p className="text-[11px] text-txt-secondary mt-0.5">{box.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── SOUND TIMELINE (interactive) ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              viewport={{ once: true }}
            >
              <span className="inline-block font-mono text-[11px] text-[var(--chrome-dark)] tracking-wider bg-white/[0.04] px-2 py-0.5 rounded mb-3">
                The Journey
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-txt-primary mb-3">
                From unbox to{" "}
                <span className="bg-gradient-to-r from-zinc-200 via-white to-zinc-400 bg-clip-text text-transparent">pure bliss.</span>
              </h2>
              <p className="text-sm text-txt-secondary leading-relaxed max-w-md">
                Every detail of the ChromeWire experience has been designed to make you forget about your earbuds and focus on what matters — the music.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease }}
              viewport={{ once: true }}
            >
              <SoundTimeline />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-txt-primary">
              Real listeners.{" "}
              <span className="bg-gradient-to-r from-zinc-200 via-white to-zinc-400 bg-clip-text text-transparent">Real sound.</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t, i) => (
              <TiltCard key={t.name} className="perspective-1000">
                <motion.div
                  initial={{ opacity: 0, y: 30, rotateY: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  transition={{ delay: i * 0.12, duration: 0.6, ease }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-5 hover:border-white/[0.12] transition-all h-full"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-0.5 mb-3"
                  >
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, scale: 0, rotate: -180 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ delay: 0.4 + i * 0.1 + j * 0.05, type: "spring", stiffness: 200 }}
                        viewport={{ once: true }}
                      >
                        <Star className="w-3.5 h-3.5 fill-zinc-300 text-zinc-300" />
                      </motion.div>
                    ))}
                  </motion.div>
                  <p className="text-sm text-txt-primary leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-400 to-zinc-600 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-zinc-100">{t.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-txt-primary">{t.name}</p>
                      <p className="text-[10px] text-txt-tertiary">Age {t.age}, {t.location}</p>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="max-w-3xl mx-auto px-6 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-txt-primary">
            Common questions
          </h2>
        </motion.div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4, ease }}
              viewport={{ once: true }}
              className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-sm font-semibold text-txt-primary pr-4">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openFaq === i ? 180 : 0 }}
                  transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                >
                  <ChevronDown className="w-4 h-4 text-txt-tertiary shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <div className="px-4 pb-4">
                      <p className="text-sm text-txt-secondary leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CTA (with background image) ─── */}
      <section className="relative z-10 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.cta}
            alt=""
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/80 to-[var(--bg-primary)]/60" />
        </div>

        <div className="relative border-t border-white/[0.06] py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto px-6 text-center"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Headphones className="w-10 h-10 mx-auto text-[var(--chrome)] mb-6" />
            </motion.div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-txt-primary leading-tight">
              Your ears deserve better.{" "}
              <span className="bg-gradient-to-r from-zinc-200 via-white to-zinc-400 bg-clip-text text-transparent">Plug in today.</span>
            </h2>
            <p className="text-txt-secondary mt-4 text-lg">
              Join thousands who switched back to wired and never looked back.
            </p>

            <MagneticButton className="inline-flex items-center gap-2 bg-gradient-to-r from-zinc-200 to-zinc-400 text-zinc-900 px-8 py-4 rounded-xl text-base font-semibold hover:from-zinc-100 hover:to-zinc-300 transition-all mt-8 shadow-xl shadow-white/10 group">
              Get ChromeWire Now
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </MagneticButton>

            <p className="text-xs text-txt-tertiary mt-4">Free UK delivery &middot; 30-day money back &middot; 1 year warranty</p>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/[0.06] py-8 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-txt-tertiary">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-zinc-300 to-zinc-500 flex items-center justify-center">
              <Headphones className="w-2.5 h-2.5 text-zinc-900" />
            </div>
            <span>ChromeWire</span>
          </div>
          <span>Premium wired earbuds</span>
          <a href="https://jpautomations.co.uk" target="_blank" rel="noopener noreferrer" className="hover:text-txt-secondary transition-colors">
            A product by <span className="font-medium text-txt-secondary">JP Automations</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
