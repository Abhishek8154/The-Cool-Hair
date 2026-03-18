/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Scissors, 
  Palette, 
  User, 
  Sparkles, 
  Heart, 
  CheckCircle2, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  MessageCircle,
  ChevronRight,
  Star,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BUSINESS_NAME = "The Cool Hair";
const PHONE_NUMBER = "+91 77108 90728";
const ADDRESS = "Shop No3, Greenfield Building, opp. fire brigade, Mapkhan Nagar, Marol, Andheri East, Mumbai, Maharashtra 400059, India";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/Uj51KrJtKMz7FPb3A";

const SERVICES = [
  {
    title: "Haircut & Styling",
    description: "Precision cuts and modern styling tailored to your face shape and personality.",
    icon: Scissors,
  },
  {
    title: "Hair Coloring",
    description: "From subtle highlights to bold transformations using premium, hair-safe products.",
    icon: Palette,
  },
  {
    title: "Beard Grooming",
    description: "Expert beard shaping, trimming, and hot towel shaves for the modern gentleman.",
    icon: User,
  },
  {
    title: "Hair Spa & Treatment",
    description: "Nourishing treatments to restore shine, health, and vitality to your hair.",
    icon: Sparkles,
  },
  {
    title: "Bridal & Occasion",
    description: "Stunning hairstyles for your most special moments and celebrations.",
    icon: Heart,
  },
];

const REVIEWS = [
  {
    name: "Rahul Sharma",
    text: "Best salon in Andheri East! The stylists are professional and really know what they're doing. Highly recommended.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    text: "I got a hair spa and coloring done here. The results were amazing and the staff is very polite. Great ambiance!",
    rating: 5,
  },
  {
    name: "Amit Verma",
    text: "Very hygienic and modern equipment. The beard grooming service is top-notch. Worth every penny.",
    rating: 5,
  },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800", // Haircut
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800", // Hair Coloring
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800", // Beard Grooming
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800", // Hair Spa
  "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800", // Bridal Styling
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800", // Salon Interior
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const onBookingSubmit = (data: any) => {
    const message = `Hello ${BUSINESS_NAME}, I'd like to book an appointment.\n\nName: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}\nMessage: ${data.message}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${PHONE_NUMBER.replace(/\D/g, '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    reset();
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "glass-nav py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#" className="text-2xl font-serif font-bold gold-text-gradient">
            {BUSINESS_NAME}
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['About', 'Services', 'Gallery', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium hover:text-gold-400 transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="#booking"
              className="px-5 py-2 rounded-full gold-gradient text-zinc-950 font-bold text-sm hover:scale-105 transition-transform"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-zinc-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-zinc-900 border-b border-white/10 p-6 flex flex-col space-y-4 md:hidden"
            >
              {['About', 'Services', 'Gallery', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium"
                >
                  {item}
                </a>
              ))}
              <a 
                href="#booking"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-3 rounded-lg gold-gradient text-zinc-950 font-bold text-center"
              >
                Book Now
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920" 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-transparent to-zinc-950" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Premium Hair Styling in <span className="gold-text-gradient">Andheri East</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
              Professional haircuts, styling and grooming services for men & women. Experience luxury at Mumbai's finest salon.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={`tel:${PHONE_NUMBER}`}
                className="w-full sm:w-auto px-8 py-4 rounded-full gold-gradient text-zinc-950 font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a 
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
              >
                <MapPin size={20} />
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
        >
          <div className="w-6 h-10 border-2 border-zinc-500 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-zinc-500 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800" 
              alt="Stylist at work" 
              className="rounded-2xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold-500/30 rounded-2xl z-0" />
          </div>
          <div>
            <span className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-4 block">About Us</span>
            <h2 className="text-4xl font-serif font-bold mb-6">Redefining Style & Confidence</h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Welcome to <span className="text-gold-400 font-semibold">{BUSINESS_NAME}</span>, your premier destination for exceptional hair care in Andheri East. Our team of professional stylists is dedicated to bringing your vision to life with precision and creativity.
            </p>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
              We combine years of experience with the latest techniques and premium products to ensure every client leaves our salon feeling refreshed, confident, and satisfied.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-gold-500" />
                <span className="font-medium">Expert Stylists</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-gold-500" />
                <span className="font-medium">Premium Products</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-gold-500" />
                <span className="font-medium">Hygienic Space</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-gold-500" />
                <span className="font-medium">Modern Tech</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-4 block">Our Services</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Luxury Treatments</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl bg-zinc-900 border border-white/5 hover:border-gold-500/30 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-colors">
                  <service.icon className="text-gold-500 group-hover:text-zinc-950 transition-colors" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Experienced Stylists", desc: "Trained professionals with years of expertise." },
              { title: "Modern Equipment", desc: "Latest tools for precision and comfort." },
              { title: "Hygienic Environment", desc: "Strict sanitization protocols for your safety." },
              { title: "Affordable Pricing", desc: "Premium services at competitive rates." }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-gold-500 mb-4 flex justify-center">
                  <Star className="fill-gold-500" size={32} />
                </div>
                <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-zinc-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-4 block">Our Work</span>
            <h2 className="text-4xl font-serif font-bold">Style Showcase</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="aspect-square overflow-hidden rounded-xl"
              >
                <img 
                  src={img} 
                  alt={`Gallery ${i}`} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold">Happy Clients</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <div key={i} className="p-8 rounded-2xl bg-zinc-950 border border-white/5">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-zinc-300 italic mb-6">"{review.text}"</p>
                <p className="font-bold text-gold-400">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking & Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Booking Form */}
          <div id="booking" className="p-8 md:p-12 rounded-3xl bg-zinc-900 border border-white/10">
            <h2 className="text-3xl font-serif font-bold mb-8">Book an Appointment</h2>
            <form onSubmit={handleSubmit(onBookingSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Full Name</label>
                <input 
                  {...register('name', { required: true })}
                  type="text" 
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:border-gold-500 outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Phone Number</label>
                <input 
                  {...register('phone', { required: true })}
                  type="tel" 
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:border-gold-500 outline-none transition-colors"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Service Interested In</label>
                <select 
                  {...register('service')}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:border-gold-500 outline-none transition-colors"
                >
                  {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Message (Optional)</label>
                <textarea 
                  {...register('message')}
                  rows={4}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:border-gold-500 outline-none transition-colors resize-none"
                  placeholder="Any special requests?"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 rounded-xl gold-gradient text-zinc-950 font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={20} />
                Send Inquiry on WhatsApp
              </button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-8">Visit Us</h2>
              <div className="space-y-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-gold-500" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Address</p>
                    <p className="text-zinc-400">{ADDRESS}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Phone className="text-gold-500" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Phone</p>
                    <a href={`tel:${PHONE_NUMBER}`} className="text-zinc-400 hover:text-gold-400 transition-colors">{PHONE_NUMBER}</a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Clock className="text-gold-500" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Opening Hours</p>
                    <p className="text-zinc-400">Mon - Sun: 10:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-64 rounded-3xl overflow-hidden border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.005123456789!2d72.87654321098765!3d19.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c87654321098%3A0x7654321098765432!2sThe%20Cool%20Hair!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a 
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors text-center font-bold flex items-center justify-center gap-2"
            >
              <ChevronRight size={20} />
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/5 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h3 className="text-2xl font-serif font-bold gold-text-gradient mb-6">{BUSINESS_NAME}</h3>
            <p className="text-zinc-500 max-w-md mb-8">
              Your premium hair salon in Andheri East, Mumbai. We specialize in modern haircuts, styling, and professional grooming services.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:text-gold-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:text-gold-400 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-zinc-500">
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold-400 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li className="flex gap-2">
                <MapPin size={16} className="shrink-0 text-gold-500" />
                {ADDRESS}
              </li>
              <li className="flex gap-2">
                <Phone size={16} className="shrink-0 text-gold-500" />
                {PHONE_NUMBER}
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-zinc-600 text-sm">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <a 
          href={`https://wa.me/${PHONE_NUMBER.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-green-500 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          title="WhatsApp Us"
        >
          <MessageCircle size={28} />
        </a>
        <a 
          href={`tel:${PHONE_NUMBER}`}
          className="md:hidden w-14 h-14 rounded-full gold-gradient text-zinc-950 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          title="Call Us"
        >
          <Phone size={28} />
        </a>
      </div>
    </div>
  );
}
