'use client';

import Image from 'next/image';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

const services = [
  'Bedroom Design',
  'Commercial Interior Design',
  'Dining Room Design',
  'Flooring Selection',
  'Interior Decorating',
  'Interior Painting',
  'Kitchen Design',
  'Lighting Design',
  'Living Room Design',
  'Refurbishment',
  'Restaurant Design',
  'Full Home Design'
];

const projects = [
  {
    title: 'Warm Modern Living Suite',
    tag: 'Living Room',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    tall: true
  },
  {
    title: 'Sculpted Bedroom Retreat',
    tag: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Marble Kitchen Atelier',
    tag: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Fine Dining Ambience',
    tag: 'Restaurant',
    image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1000&q=80',
    tall: true
  },
  {
    title: 'Executive Commercial Lounge',
    tag: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80'
  },
  {
    title: 'Full Home Luxury Flow',
    tag: 'Full Home',
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80',
    tall: true
  }
];

const reviews = [
  {
    quote: 'A refined transformation with premium finishes, flawless lighting, and a very smooth execution experience.',
    name: 'Priya R.',
    role: 'Full Home Interior'
  },
  {
    quote: 'Their 3D previews made every decision effortless. The final kitchen and living room felt truly world-class.',
    name: 'Arjun M.',
    role: 'Kitchen + Living Room'
  },
  {
    quote: 'Elegant, bright, luxurious, and practical. Hayagriva created a restaurant ambience our customers love.',
    name: 'Sneha V.',
    role: 'Restaurant Design'
  }
];

const statCards = [
  { value: '57+', label: 'Five Star Reviews' },
  { value: '12', label: 'Signature Services' },
  { value: '100%', label: 'Premium Focus' }
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0 }
};

function FloatingCursor() {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const smoothX = useSpring(x, { stiffness: 80, damping: 22 });
  const smoothY = useSpring(y, { stiffness: 80, damping: 22 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 110);
      y.set(event.clientY - 110);
    };

    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  return <motion.div aria-hidden className="cursor-orb" style={{ x: smoothX, y: smoothY }} />;
}

function RoomPreview() {
  return (
    <motion.div
      aria-label="Animated 3D luxury room preview"
      className="perspective-1200 relative mx-auto h-[390px] w-full max-w-[520px] sm:h-[480px]"
      initial={{ opacity: 0, rotateY: -18, y: 40 }}
      animate={{ opacity: 1, rotateY: 0, y: 0 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="room-shell absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 sm:h-96 sm:w-96"
        animate={{ rotateZ: [-36, -32, -36], y: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="room-floor absolute inset-0 rounded-[34px] bg-gradient-to-br from-[#f7e8d1] via-white to-[#d9b778]" />
        <div className="room-wall absolute left-0 top-0 h-full w-10 rounded-l-[30px] bg-gradient-to-b from-white to-[#ead8c0]" />
        <div className="room-wall absolute right-0 top-0 h-full w-12 rounded-r-[30px] bg-gradient-to-b from-[#fff7ea] to-[#e6ceb0]" />
        <div className="room-panel absolute left-12 top-12 h-20 w-52 rounded-2xl bg-white/80 shadow-luxury" />
        <div className="room-panel absolute bottom-16 left-16 h-20 w-44 rounded-3xl bg-gradient-to-r from-[#c6a069] to-[#f3ddb2] shadow-luxury" />
        <div className="room-panel absolute bottom-24 right-12 h-28 w-16 rounded-2xl bg-[#f9f0e3] shadow-luxury" />
        <div className="absolute left-24 top-24 h-16 w-16 rounded-full bg-gradient-to-br from-white to-champagne shadow-glow" />
      </motion.div>
      <motion.div
        className="glass absolute left-2 top-8 rounded-3xl p-4 sm:left-8"
        animate={{ y: [0, -14, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-xs uppercase tracking-[0.35em] text-gold">3D Preview</p>
        <p className="mt-1 font-display text-3xl">Luxury Room</p>
      </motion.div>
      <motion.div
        className="glass absolute bottom-7 right-1 rounded-3xl p-4 sm:right-8"
        animate={{ y: [0, 12, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-2xl font-bold gold-text">57+</p>
        <p className="text-sm text-graphite/70">5 star reviews</p>
      </motion.div>
    </motion.div>
  );
}

function SectionLabel({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="mx-auto max-w-3xl text-center"
    >
      <p className="text-sm font-bold uppercase tracking-[0.42em] text-gold">{eyebrow}</p>
      <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.95] text-graphite md:text-7xl">{title}</h2>
      <p className="mt-6 text-lg leading-8 text-graphite/68">{text}</p>
    </motion.div>
  );
}

export default function Home() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -120]);
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const serviceIcons = useMemo(() => ['✦', '◈', '⌂', '◌', '✧', '◇'], []);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main className="relative min-h-screen overflow-hidden font-sans">
      {loading && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-radial-luxury"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="glass rounded-[36px] px-10 py-8 text-center shadow-luxury"
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="mx-auto mb-5 h-14 w-14 rounded-full border border-gold/25 bg-gradient-to-br from-white via-champagne to-gold shadow-glow"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
            <p className="font-display text-4xl font-semibold text-graphite">Hayagriva</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.4em] text-gold">Preparing Luxury Experience</p>
          </motion.div>
        </motion.div>
      )}
      <FloatingCursor />
      <motion.div className="fixed left-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-gold via-champagne to-clay" style={{ scaleX }} />

      <header className="fixed left-0 right-0 top-4 z-40 px-4">
        <nav className="glass luxury-container flex items-center justify-between rounded-full px-5 py-3">
          <a href="#home" className="font-display text-2xl font-bold tracking-tight text-graphite">
            Hayagriva<span className="gold-text">.</span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-semibold text-graphite/70 md:flex">
            <a href="#about" className="transition hover:text-gold">About</a>
            <a href="#services" className="transition hover:text-gold">Services</a>
            <a href="#projects" className="transition hover:text-gold">Projects</a>
            <a href="#contact" className="transition hover:text-gold">Contact</a>
          </div>
          <a href="tel:09573178887" className="rounded-full bg-graphite px-5 py-2 text-sm font-bold text-white shadow-luxury transition hover:-translate-y-0.5 hover:bg-gold">
            Call Now
          </a>
        </nav>
      </header>

      <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32">
        <motion.div className="absolute inset-0 -z-10" style={{ y: heroY }}>
          <Image
            src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1800&q=85"
            alt="Bright luxury interior hero background"
            fill
            priority
            className="object-cover opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-radial-luxury" />
        </motion.div>
        <div className="luxury-container grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr]">
          <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
            <motion.p variants={fadeUp} className="mb-5 inline-flex rounded-full border border-gold/25 bg-white/55 px-5 py-2 text-sm font-bold uppercase tracking-[0.34em] text-gold shadow-glow backdrop-blur">
              Visakhapatnam Luxury Interior Studio
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-display text-6xl font-semibold leading-[0.9] text-graphite sm:text-7xl lg:text-8xl">
              Cinematic 3D interiors for modern luxury living.
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-lg leading-8 text-graphite/70 sm:text-xl">
              Hayagriva Interior Designers creates bright, elegant homes and commercial spaces with immersive 3D previews, refined materials, and smooth end-to-end execution.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="rounded-full bg-graphite px-8 py-4 text-center font-bold text-white shadow-luxury transition hover:-translate-y-1 hover:bg-gold">
                Book Consultation
              </a>
              <a href="#projects" className="glass rounded-full px-8 py-4 text-center font-bold text-graphite transition hover:-translate-y-1 hover:text-gold">
                View Projects
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-10 grid gap-4 sm:grid-cols-3">
              {statCards.map((stat) => (
                <div key={stat.label} className="glass rounded-3xl p-5">
                  <p className="font-display text-4xl font-bold gold-text">{stat.value}</p>
                  <p className="mt-1 text-sm font-semibold text-graphite/66">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
          <RoomPreview />
        </div>
      </section>

      <section id="about" className="py-24 sm:py-32">
        <div className="luxury-container grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="perspective-1200"
          >
            <motion.div
              className="tilt-card glass relative overflow-hidden rounded-[42px] p-4"
              animate={{ rotateY: [0, 4, 0], rotateX: [0, -2, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=85"
                alt="Elegant beige interior showcase"
                width={900}
                height={980}
                className="h-[520px] w-full rounded-[34px] object-cover"
              />
              <div className="glass absolute bottom-8 left-8 right-8 rounded-3xl p-5">
                <p className="text-xs font-bold uppercase tracking-[0.36em] text-gold">Design Philosophy</p>
                <p className="mt-2 font-display text-3xl">Light, layered, timeless.</p>
              </div>
            </motion.div>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ duration: 0.75 }}>
            <p className="text-sm font-bold uppercase tracking-[0.42em] text-gold">About Hayagriva</p>
            <h2 className="mt-4 font-display text-5xl font-semibold leading-none md:text-7xl">Luxury spaces shaped with precision and warmth.</h2>
            <p className="mt-7 text-lg leading-8 text-graphite/70">
              From concept planning to final styling, our team blends modern functionality with soft gold accents, light wood tones, tactile textures, and future-ready 3D visualization so every room feels intentional before execution begins.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {['Creativity-led concepts', 'Premium material palettes', 'Modern 3D planning', 'Smooth project execution'].map((item) => (
                <div key={item} className="glass rounded-3xl p-5 font-semibold text-graphite/80">✦ {item}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="py-24 sm:py-32">
        <div className="luxury-container">
          <SectionLabel eyebrow="Signature Services" title="Every detail, beautifully orchestrated." text="Explore premium design solutions for private residences, restaurants, and high-performing commercial interiors." />
          <div className="perspective-1200 mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <motion.article
                key={service}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: (index % 4) * 0.05 }}
                className="tilt-card glass group rounded-[32px] p-6"
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-champagne text-2xl text-gold shadow-glow">
                  {serviceIcons[index % serviceIcons.length]}
                </div>
                <h3 className="font-display text-3xl font-semibold text-graphite">{service}</h3>
                <p className="mt-3 text-sm leading-6 text-graphite/62">Bespoke layouts, refined finishes, layered lighting, and realistic previews tailored to your lifestyle.</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 sm:py-32">
        <div className="luxury-container">
          <SectionLabel eyebrow="Portfolio" title="Cinematic spaces with depth and atmosphere." text="A curated visual journey across modern homes, luxury bedrooms, restaurants, kitchens, living rooms, and commercial environments." />
          <div className="masonry mt-16">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                className="tilt-card glass group relative overflow-hidden rounded-[34px] p-3"
                initial={{ opacity: 0, y: 44, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: (index % 3) * 0.08 }}
              >
                <div className="relative overflow-hidden rounded-[28px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={900}
                    height={project.tall ? 1160 : 760}
                    className={`${project.tall ? 'h-[520px]' : 'h-[360px]'} w-full object-cover transition duration-700 group-hover:scale-110`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 via-transparent to-white/10 opacity-80" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.32em] text-champagne">{project.tag}</p>
                    <h3 className="mt-2 font-display text-3xl font-semibold">{project.title}</h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="luxury-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.42em] text-gold">Why Choose Us</p>
            <h2 className="mt-4 font-display text-5xl font-semibold leading-none md:text-7xl">Premium quality with calm, clear execution.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {['5 Star Reviews', 'Premium Quality', 'Modern Designs', 'Experienced Designers', 'Smooth Project Execution', 'Transparent Consultation'].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="glass rounded-[30px] p-6"
              >
                <p className="font-display text-5xl font-bold gold-text">{index === 0 ? '57' : index === 4 ? '01' : '5★'}</p>
                <p className="mt-3 text-lg font-bold text-graphite">{item}</p>
                <p className="mt-2 text-sm leading-6 text-graphite/62">Layered planning, elevated detailing, and refined coordination for a polished result.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="luxury-container">
          <SectionLabel eyebrow="Testimonials" title="Loved by clients, rated five stars." text="57 reviews, all 5 star, reflecting premium service, thoughtful designs, and confident project delivery." />
          <div className="mt-16 overflow-hidden">
            <motion.div
              className="flex w-max gap-6"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            >
              {[...reviews, ...reviews].map((review, index) => (
                <article key={`${review.name}-${index}`} className="glass w-[320px] rounded-[34px] p-8 sm:w-[420px]">
                  <p className="text-2xl text-gold">★★★★★</p>
                  <p className="mt-6 text-lg leading-8 text-graphite/72">“{review.quote}”</p>
                  <div className="mt-8 border-t border-gold/15 pt-5">
                    <p className="font-bold text-graphite">{review.name}</p>
                    <p className="text-sm text-graphite/55">{review.role}</p>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 sm:py-32">
        <div className="luxury-container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass rounded-[42px] p-8 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.42em] text-gold">Contact</p>
            <h2 className="mt-4 font-display text-5xl font-semibold leading-none">Book your premium consultation.</h2>
            <div className="mt-8 space-y-5 text-graphite/72">
              <p><strong className="text-graphite">Phone:</strong> <a href="tel:09573178887" className="hover:text-gold">095731 78887</a></p>
              <p><strong className="text-graphite">Address:</strong> Second Floor, DR DEEN COMPLEX, 51-15-1/6, Opposite Tech Mahindra, Satyam Junction, Kranthi Nagar, Maddilapalem, Visakhapatnam, Andhra Pradesh 530013</p>
              <p><strong className="text-graphite">Reviews:</strong> 57 Reviews – All 5 Star</p>
            </div>
            <div className="mt-8 overflow-hidden rounded-[30px] border border-white/70 shadow-luxury">
              <iframe
                title="Hayagriva Interior Designers Google Map"
                src="https://www.google.com/maps?q=DR%20DEEN%20COMPLEX%20Satyam%20Junction%20Maddilapalem%20Visakhapatnam%20530013&output=embed"
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
          </div>
          <form onSubmit={submit} className="glass rounded-[42px] p-8 sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              {['Name', 'Phone'].map((label) => (
                <label key={label} className="group relative block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.28em] text-gold">{label}</span>
                  <input className="w-full rounded-2xl border border-gold/15 bg-white/70 px-5 py-4 outline-none transition focus:border-gold focus:shadow-glow" required />
                </label>
              ))}
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.28em] text-gold">Project Type</span>
              <select className="w-full rounded-2xl border border-gold/15 bg-white/70 px-5 py-4 outline-none transition focus:border-gold focus:shadow-glow">
                {services.map((service) => <option key={service}>{service}</option>)}
              </select>
            </label>
            <label className="mt-5 block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.28em] text-gold">Vision</span>
              <textarea className="min-h-40 w-full rounded-2xl border border-gold/15 bg-white/70 px-5 py-4 outline-none transition focus:border-gold focus:shadow-glow" placeholder="Tell us about your dream interior..." />
            </label>
            <button className="mt-7 w-full rounded-full bg-graphite px-8 py-4 font-bold text-white shadow-luxury transition hover:-translate-y-1 hover:bg-gold" type="submit">
              Send Consultation Request
            </button>
            {sent && <p className="mt-5 rounded-2xl bg-champagne/40 px-5 py-4 text-center font-semibold text-graphite">Thank you. Our design team will contact you shortly.</p>}
          </form>
        </div>
      </section>

      <footer className="border-t border-gold/15 py-12">
        <div className="luxury-container flex flex-col gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <div>
            <p className="font-display text-3xl font-bold">Hayagriva Interior Designers<span className="gold-text">.</span></p>
            <p className="mt-2 text-sm text-graphite/62">Designed with modern luxury experience.</p>
          </div>
          <div className="flex justify-center gap-3">
            {['IG', 'FB', 'IN'].map((social) => (
              <a key={social} href="#home" className="glass flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition hover:-translate-y-1 hover:text-gold">
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
