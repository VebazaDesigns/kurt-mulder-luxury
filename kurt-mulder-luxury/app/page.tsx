'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Crown,
  Camera,
  Send,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Search,
  Sparkles,
  Users,
  UtensilsCrossed,
  Waves,
  Wifi,
} from 'lucide-react';

const rooms = [
  {
    title: 'Luxury Suite',
    description:
      'A serene suite with sculpted interiors, curated lighting, and bespoke amenities for restorative stays.',
    price: '$980',
    image: '/assets/room-luxury-suite.png',
  },
  {
    title: 'Ocean View Room',
    description:
      'Wake to panoramic water views, sunrise reflections, and private balcony moments above the shoreline.',
    price: '$760',
    image: '/assets/room-ocean-view.png',
  },
  {
    title: 'Executive Suite',
    description:
      'Crafted for refined business and leisure with expansive living spaces and effortless privacy.',
    price: '$1,140',
    image: '/assets/room-executive-suite.png',
  },
  {
    title: 'Penthouse Experience',
    description:
      'Our signature residence with elevated architecture, curated art, and uninterrupted horizon views.',
    price: '$2,480',
    image: '/assets/room-penthouse.png',
  },
];

const amenities = [
  { title: 'Infinity Pool', image: '/assets/amenity-pool.png', icon: Waves },
  { title: 'Luxury Spa', image: '/assets/amenity-spa.png', icon: Sparkles },
  {
    title: 'Rooftop Dining',
    image: '/assets/amenity-dining.png',
    icon: UtensilsCrossed,
  },
  { title: 'Ocean Views', image: '/assets/amenity-views.png', icon: Mountain },
  { title: 'Private Lounge', image: '/assets/amenity-lounge.png', icon: Crown },
  { title: 'High-Speed WiFi', image: '/assets/amenity-wifi.png', icon: Wifi },
];

const galleryImages = [
  '/assets/gallery-1.png',
  '/assets/gallery-2.png',
  '/assets/gallery-3.png',
  '/assets/gallery-4.png',
  '/assets/gallery-5.png',
  '/assets/gallery-6.png',
];

const testimonials = [
  {
    quote:
      'Every detail felt intentional — from the scent in the lobby to the stillness of the suite. Truly exceptional.',
    name: 'Amelia Grant',
    role: 'New York, USA',
  },
  {
    quote:
      'The property blends architectural beauty with warm hospitality. It felt like a private retreat designed just for us.',
    name: 'Lucas Bennett',
    role: 'London, UK',
  },
  {
    quote:
      'A flawless stay. The service was discreet, the dining was exquisite, and the ocean view was unforgettable.',
    name: 'Sofia Nakamura',
    role: 'Tokyo, Japan',
  },
];

type RevealProps = {
  children: React.ReactNode;
  className?: string;
};

function Reveal({ children, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5200);

    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () =>
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  const previousTestimonial = () =>
    setTestimonialIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );

  return (
    <div className="overflow-x-hidden bg-[var(--color-cream)] text-[var(--color-charcoal)]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/25 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-white lg:px-10">
            <a href="#top" className="font-serif text-xl tracking-[0.12em] uppercase">
              Kurt Mulder
            </a>

            <nav className="hidden items-center gap-8 text-xs tracking-[0.14em] uppercase md:flex">
              <a href="#rooms" className="hover:text-[var(--color-gold)] transition-colors">
                Rooms
              </a>
              <a
                href="#amenities"
                className="hover:text-[var(--color-gold)] transition-colors"
              >
                Amenities
              </a>
              <a
                href="#gallery"
                className="hover:text-[var(--color-gold)] transition-colors"
              >
                Gallery
              </a>
              <a
                href="#contact"
                className="hover:text-[var(--color-gold)] transition-colors"
              >
                Contact
              </a>
            </nav>

            <a
              href="#booking"
              className="rounded-full border border-white/50 px-4 py-2 text-[11px] tracking-[0.14em] uppercase transition-all hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              Book Now
            </a>
          </div>
        </header>

        <main id="top">
          <section className="relative min-h-screen">
            <motion.div
              className="hero-pan absolute inset-0"
              initial={{ scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/assets/hero.png"
                alt="Luxury hotel infinity pool with warm evening lighting"
                fill
                className="object-cover"
                priority
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/80" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,229,219,0.3),transparent_34%)]" />

            <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-28 pb-14 lg:px-10">
              <Reveal className="max-w-3xl text-white">
                <p className="mb-5 text-xs tracking-[0.28em] uppercase text-white/75">
                  A Curated Coastal Retreat
                </p>
                <h1 className="font-serif text-5xl leading-[1.04] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
                  Escape Into Modern Luxury
                </h1>
                <p className="mt-7 max-w-2xl text-base leading-8 text-white/88 sm:text-lg">
                  Experience premium comfort, elegant spaces, and unforgettable
                  hospitality designed for modern travelers.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="#booking"
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-medium tracking-[0.15em] uppercase text-black transition-all hover:-translate-y-0.5 hover:bg-[var(--color-gold)]"
                  >
                    Book Your Stay
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="#rooms"
                    className="inline-flex items-center rounded-full border border-white/65 px-7 py-3 text-xs font-medium tracking-[0.15em] uppercase text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
                  >
                    Explore Rooms
                  </a>
                </div>
              </Reveal>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-6 bottom-10 hidden w-[360px] rounded-3xl border border-white/20 bg-black/45 p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl lg:block"
              >
                <p className="text-[11px] tracking-[0.24em] uppercase text-white/70">
                  Private Reservation
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-2xl border border-white/20 bg-white/5 p-3">
                    <p className="text-white/70">Check-In</p>
                    <p className="mt-1 font-medium">22 Jun 2026</p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/5 p-3">
                    <p className="text-white/70">Check-Out</p>
                    <p className="mt-1 font-medium">26 Jun 2026</p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/5 p-3">
                    <p className="text-white/70">Guests</p>
                    <p className="mt-1 font-medium">2 Adults</p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/5 p-3">
                    <p className="text-white/70">Room</p>
                    <p className="mt-1 font-medium">Ocean View</p>
                  </div>
                </div>
                <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-xs font-medium tracking-[0.14em] uppercase text-black transition-colors hover:bg-[var(--color-gold)]">
                  Search Availability
                  <Search className="h-4 w-4" />
                </button>
              </motion.div>
            </div>
          </section>

          <section id="booking" className="bg-[var(--color-beige)] px-6 py-20 lg:px-10">
            <Reveal className="mx-auto max-w-7xl rounded-[2rem] border border-[var(--color-sand)] bg-white p-6 shadow-[0_30px_80px_rgba(26,26,26,0.08)] sm:p-9 lg:p-12">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-slate)]">
                    Tailored Booking
                  </p>
                  <h2 className="mt-2 font-serif text-3xl tracking-[-0.01em] sm:text-4xl">
                    Reserve Your Signature Stay
                  </h2>
                </div>
                <p className="max-w-xl text-sm leading-7 text-[var(--color-slate)]">
                  Designed to mirror the experience of premium concierge systems,
                  with clean spacing, understated elegance, and effortless flow.
                </p>
              </div>

              <div className="grid gap-3 lg:grid-cols-5">
                {[
                  { label: 'Check-In', value: 'Jun 22, 2026', icon: CalendarDays },
                  { label: 'Check-Out', value: 'Jun 26, 2026', icon: CalendarDays },
                  { label: 'Guests', value: '2 Adults', icon: Users },
                  { label: 'Room', value: 'Executive Suite', icon: BedDouble },
                ].map((item) => (
                  <button
                    key={item.label}
                    className="group rounded-2xl border border-[var(--color-sand)] bg-white px-5 py-4 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--color-gold)] hover:shadow-[0_14px_28px_rgba(26,26,26,0.1)]"
                  >
                    <div className="flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[var(--color-slate)]">
                      <item.icon className="h-3.5 w-3.5" />
                      {item.label}
                    </div>
                    <p className="mt-2 text-sm font-medium text-[var(--color-charcoal)]">
                      {item.value}
                    </p>
                  </button>
                ))}

                <button className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--color-charcoal)] px-5 py-4 text-xs tracking-[0.15em] uppercase text-white transition-all hover:-translate-y-0.5 hover:bg-black">
                  Search Availability
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </Reveal>
          </section>

          <section id="rooms" className="bg-white px-6 py-24 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <Reveal className="mb-14 max-w-3xl">
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-slate)]">
                  Stay Collection
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-[-0.01em] sm:text-5xl">
                  Elegant Spaces, Elevated Comfort
                </h2>
              </Reveal>

              <div className="grid gap-8 md:grid-cols-2">
                {rooms.map((room) => (
                  <Reveal key={room.title} className="h-full" >
                    <article className="group h-full overflow-hidden rounded-3xl border border-[var(--color-sand)] bg-[var(--color-cream)] shadow-[0_20px_55px_rgba(26,26,26,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_rgba(26,26,26,0.12)]">
                      <div className="relative h-72 overflow-hidden">
                        <Image
                          src={room.image}
                          alt={room.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      </div>
                      <div className="p-7 sm:p-8">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <h3 className="font-serif text-2xl">{room.title}</h3>
                          <p className="text-sm tracking-[0.09em] uppercase text-[var(--color-slate)]">
                            {room.price} / Night
                          </p>
                        </div>
                        <p className="text-sm leading-7 text-[var(--color-slate)]">
                          {room.description}
                        </p>
                        <button className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[var(--color-charcoal)] transition-colors group-hover:text-[var(--color-gold)]">
                          View Room
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section id="amenities" className="bg-[var(--color-charcoal)]">
            {amenities.map((amenity, index) => {
              const isLight = index % 2 === 0;
              const Icon = amenity.icon;

              return (
                <Reveal key={amenity.title}>
                  <div
                    className={`grid min-h-[360px] items-stretch md:grid-cols-2 ${
                      isLight
                        ? 'bg-[var(--color-beige)] text-[var(--color-charcoal)]'
                        : 'bg-[var(--color-charcoal)] text-white'
                    }`}
                  >
                    <div
                      className={`order-2 flex items-center px-6 py-12 md:px-12 lg:px-16 ${
                        isLight ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <div className="max-w-md">
                        <div
                          className={`mb-5 inline-flex rounded-full border p-3 ${
                            isLight ? 'border-black/20' : 'border-white/20'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-serif text-3xl">{amenity.title}</h3>
                        <p
                          className={`mt-4 text-sm leading-7 ${
                            isLight ? 'text-[var(--color-slate)]' : 'text-white/78'
                          }`}
                        >
                          Thoughtfully crafted spaces that combine wellness,
                          privacy, and contemporary design for a complete luxury
                          escape.
                        </p>
                      </div>
                    </div>

                    <div
                      className={`relative order-1 h-[320px] overflow-hidden md:h-auto ${
                        isLight ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      <Image
                        src={amenity.image}
                        alt={amenity.title}
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </section>

          <section className="bg-white px-6 py-24 lg:px-10">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal>
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-slate)]">
                  About Kurt Mulder
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-[-0.01em] sm:text-5xl">
                  Hospitality as a Curated Art Form
                </h2>
                <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--color-slate)]">
                  We combine modern architecture, discreet service, and deeply
                  personal care to create a destination that feels both globally
                  refined and deeply intimate. Every moment is designed with
                  intention—from your first welcome to your final sunset.
                </p>
              </Reveal>

              <Reveal>
                <div className="relative h-[440px] overflow-hidden rounded-[2rem] shadow-[0_25px_60px_rgba(26,26,26,0.15)]">
                  <Image
                    src="/assets/gallery-5.png"
                    alt="Elegant luxury hotel lobby"
                    fill
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </section>

          <section id="gallery" className="bg-[var(--color-beige)] px-6 py-24 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <Reveal className="mb-14 max-w-2xl">
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-slate)]">
                  Gallery
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-[-0.01em] sm:text-5xl">
                  Cinematic Moments Across the Estate
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:grid-rows-2">
                {galleryImages.map((image, index) => (
                  <Reveal
                    key={image}
                    className={[
                      'group relative overflow-hidden rounded-3xl',
                      index === 0 ? 'md:col-span-7 md:row-span-2 min-h-[500px]' : '',
                      index === 1 ? 'md:col-span-5 min-h-[240px]' : '',
                      index === 2 ? 'md:col-span-3 min-h-[240px]' : '',
                      index === 3 ? 'md:col-span-4 min-h-[240px]' : '',
                      index === 4 ? 'md:col-span-5 min-h-[240px]' : '',
                      index === 5 ? 'md:col-span-5 min-h-[240px]' : '',
                    ].join(' ')}
                  >
                    <Image
                      src={image}
                      alt={`Kurt Mulder gallery image ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-80" />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[var(--color-charcoal)] px-6 py-24 text-white lg:px-10">
            <div className="mx-auto max-w-7xl">
              <Reveal className="mb-10 text-center">
                <p className="text-xs tracking-[0.2em] uppercase text-white/70">
                  Guest Voices
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-[-0.01em] sm:text-5xl">
                  Testimonials
                </h2>
              </Reveal>

              <div className="mx-auto max-w-3xl rounded-3xl border border-white/15 bg-white/5 p-8 text-center backdrop-blur-sm sm:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonials[testimonialIndex].name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-serif text-2xl leading-relaxed text-white sm:text-3xl">
                      “{testimonials[testimonialIndex].quote}”
                    </p>
                    <p className="mt-8 text-sm tracking-[0.16em] uppercase text-white/65">
                      {testimonials[testimonialIndex].name} ·{' '}
                      {testimonials[testimonialIndex].role}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    onClick={previousTestimonial}
                    className="rounded-full border border-white/30 p-2 transition-colors hover:border-white hover:bg-white/10"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {testimonials.map((testimonial, index) => (
                    <button
                      key={testimonial.name}
                      onClick={() => setTestimonialIndex(index)}
                      className={`h-2.5 rounded-full transition-all ${
                        testimonialIndex === index
                          ? 'w-8 bg-[var(--color-gold)]'
                          : 'w-2.5 bg-white/40'
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                  <button
                    onClick={nextTestimonial}
                    className="rounded-full border border-white/30 p-2 transition-colors hover:border-white hover:bg-white/10"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="bg-white px-6 py-24 lg:px-10">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.05fr]">
              <Reveal>
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-slate)]">
                  Contact & Inquiry
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-[-0.01em] sm:text-5xl">
                  Plan Your Arrival
                </h2>
                <p className="mt-6 max-w-lg text-sm leading-7 text-[var(--color-slate)]">
                  Speak with our reservations team for private transfers,
                  curated itineraries, and personalized experiences designed
                  around your stay.
                </p>

                <div className="mt-10 space-y-4 text-sm text-[var(--color-slate)]">
                  <p className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[var(--color-charcoal)]" />
                    +1 (305) 555-0189
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[var(--color-charcoal)]" />
                    reservations@kurtmulderhotel.com
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[var(--color-charcoal)]" />
                    88 Horizon Cliffs, Big Sur, California
                  </p>
                </div>

                <button className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)] px-5 py-3 text-xs tracking-[0.14em] uppercase transition-all hover:-translate-y-0.5 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Concierge
                </button>
              </Reveal>

              <Reveal>
                <div className="rounded-[2rem] border border-[var(--color-sand)] p-5 shadow-[0_20px_55px_rgba(26,26,26,0.08)] sm:p-8">
                  <form className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="First name"
                      className="rounded-xl border border-[var(--color-sand)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-gold)]"
                    />
                    <input
                      type="text"
                      placeholder="Last name"
                      className="rounded-xl border border-[var(--color-sand)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-gold)]"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="rounded-xl border border-[var(--color-sand)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-gold)] sm:col-span-2"
                    />
                    <textarea
                      placeholder="Tell us about your stay plans"
                      rows={5}
                      className="rounded-xl border border-[var(--color-sand)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-gold)] sm:col-span-2"
                    />
                    <button className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-charcoal)] px-5 py-3 text-xs tracking-[0.14em] uppercase text-white transition-colors hover:bg-black sm:col-span-2">
                      Send Inquiry
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </form>

                  <div className="relative mt-6 h-52 overflow-hidden rounded-2xl">
                    <iframe
                      title="Kurt Mulder Hotel Location"
                      src="https://maps.google.com/maps?q=Big%20Sur%2C%20California&t=&z=11&ie=UTF8&iwloc=&output=embed"
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="bg-[var(--color-charcoal)] px-6 py-12 text-white lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-serif text-2xl tracking-[0.06em]">Kurt Mulder</p>
              <p className="mt-1 text-xs tracking-[0.14em] uppercase text-white/60">
                Modern Luxury Hotel
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs tracking-[0.14em] uppercase text-white/75">
              <a href="#rooms" className="transition-colors hover:text-[var(--color-gold)]">
                Rooms
              </a>
              <a
                href="#amenities"
                className="transition-colors hover:text-[var(--color-gold)]"
              >
                Amenities
              </a>
              <a
                href="#gallery"
                className="transition-colors hover:text-[var(--color-gold)]"
              >
                Gallery
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-[var(--color-gold)]"
              >
                Contact
              </a>
            </div>

            <div className="flex items-center gap-3">
              {[Send, Camera, Globe].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="rounded-full border border-white/25 p-2 text-white/80 transition-all hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="mx-auto mt-7 max-w-7xl border-t border-white/12 pt-6 text-xs text-white/55">
            © 2026 Kurt Mulder Hotel. All rights reserved.
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
