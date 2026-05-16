import { Menu, X, Phone, MapPin, Award, Clock, Scissors, Sparkles, Heart, Send } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Label } from './components/ui/label';
import logoImg from '../imports/sharmi  logo.png';
import gallery1 from '../imports/1 (1).jpeg';
import gallery2 from '../imports/1 (2).jpeg';
import gallery3 from '../imports/1 (3).jpeg';
import gallery4 from '../imports/1 (4).jpeg';
import gallery5 from '../imports/1 (5).jpeg';
import gallery6 from '../imports/1 (6).jpeg';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [web3Response, setWeb3Response] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    // Basic client-side validation
    const errors: { [key: string]: string } = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Enter a valid email';
    }
    if (!formData.phone.trim()) errors.phone = 'Phone is required';
    if (!formData.message.trim()) errors.message = 'Message is required';

    if (Object.keys(errors).length) {
      setFormErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        access_key: 'e77fcf85-5374-4200-9fec-7a038590147c',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      };

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      console.log('web3forms response', data);
      setWeb3Response(data.message || (data.success ? 'Message sent via Web3Forms.' : 'Submission response received.'));
      if (data.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => {
          window.location.href = '#contact-thankyou';
        }, 800);
      } else {
        setFormErrors({ submit: data.message || 'Submission failed. Please try again.' });
        setWeb3Response(data.message || 'Submission failed.');
      }
    } catch (err) {
      setFormErrors({ submit: 'Network error. Please try again later.' });
      setWeb3Response('Network error. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hi, I would like to inquire about your classes and services.');
    window.open(`https://wa.me/916382194871?text=${message}`, '_blank');
  };

  const galleryDriveLink = 'https://drive.google.com/drive/folders/1r27N55VSSzP-Kg192XnOfue-BVMNccp_?usp=drive_link';

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-pink-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="Sharmi AARI Designer Logo" className="h-12 w-14 rounded-2xl object-cover border border-pink-500/20 shadow-lg" />
              <span className="flex items-center gap-2 text-lg sm:text-xl leading-none">
                <span className="calligraphy text-zinc-100">Sharmi</span>
                <span className="font-semibold text-pink-400">AARI</span>
                <span className="calligraphy text-zinc-100">Designer</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('home')} className="hover:text-pink-300 transition-colors">Home</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-pink-300 transition-colors">About</button>
              <button onClick={() => scrollToSection('classes')} className="hover:text-pink-300 transition-colors">Classes</button>
              <button onClick={() => scrollToSection('services')} className="hover:text-pink-300 transition-colors">Services</button>
              <button onClick={() => scrollToSection('gallery')} className="hover:text-pink-300 transition-colors">Gallery</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-pink-300 transition-colors">Contact</button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 hover:text-pink-300 transition-colors">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 hover:text-pink-300 transition-colors">About</button>
              <button onClick={() => scrollToSection('classes')} className="block w-full text-left py-2 hover:text-pink-300 transition-colors">Classes</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2 hover:text-pink-300 transition-colors">Services</button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left py-2 hover:text-pink-300 transition-colors">Gallery</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 hover:text-pink-300 transition-colors">Contact</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-b from-black via-zinc-950 to-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl mb-6 font-semibold leading-tight tracking-tight">
                Master the Art of <span className="text-pink-400">Aari Embroidery</span>
              </h1>
              <p className="text-xl md:text-2xl text-zinc-300 mb-8 max-w-3xl leading-relaxed">
                Professional tailoring and embroidery classes from basic to advanced level.
                Create beautiful designs, master traditional techniques, and earn your certificate.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection('classes')}
                  className="px-8 py-3 bg-pink-500 hover:bg-pink-600 rounded-lg transition-colors"
                >
                  Explore Classes
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-3 border border-zinc-700 hover:border-pink-400 rounded-lg transition-colors"
                >
                  Get in Touch
                </button>
              </div>
            </div>
            <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden">
              <ImageWithFallback
                src={logoImg}
                alt="Aari embroidery work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-12 text-center">Why Choose <span className="text-pink-400">Sharmi AARI Designer</span></h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 shadow-lg">
              <Award className="w-12 h-12 mx-auto mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Certificate Provided</h3>
              <p className="text-zinc-400">Recognized certification upon course completion</p>
            </div>
            <div className="text-center p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 shadow-lg">
              <Clock className="w-12 h-12 mx-auto mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Flexible Timing</h3>
              <p className="text-zinc-400">Classes scheduled to fit your busy lifestyle</p>
            </div>
            <div className="text-center p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 shadow-lg">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Basic to Advanced</h3>
              <p className="text-zinc-400">Comprehensive training for all skill levels</p>
            </div>
            <div className="text-center p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 shadow-lg">
              <Heart className="w-12 h-12 mx-auto mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Expert Guidance</h3>
              <p className="text-zinc-400">Learn from experienced professionals</p>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.5fr] items-center">
            <div className="bg-pink-500/10 border border-pink-400/20 p-8 rounded-3xl shadow-lg">
              <p className="text-pink-300 uppercase text-sm tracking-[0.3em] mb-4">Meet the Tutor</p>
              <h3 className="text-3xl font-semibold mb-4 text-zinc-100">S Radha</h3>
              <p className="text-zinc-300 mb-4">With over 8 years of dedicated experience in tailoring and Aari embroidery, S Radha brings expert training, personal mentorship, and proven results for every student.</p>
              <ul className="space-y-3 text-zinc-300">
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 mt-1">✓</span>
                  Expert in Aari embroidery and designer blouse stitching
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 mt-1">✓</span>
                  Personal guidance for beginners through advanced learners
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 mt-1">✓</span>
                  Skilled in traditional handwork and modern styling
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 mt-1">✓</span>
                  Trusted by local students for quality and career-ready skills
                </li>
              </ul>
            </div>
            <div className="rounded-3xl overflow-hidden border border-zinc-700 bg-zinc-950 p-8">
              <h4 className="text-2xl mb-4">Why choose S Radha as your tutor?</h4>
              <p className="text-zinc-400 mb-4">S Radha has trained many students in the art of embroidery and tailoring, helping them build confidence, sharpen needlework skills, and complete beautiful, professional-grade garments.</p>
              <p className="text-zinc-400">The tutoring blends hands-on practice, real project experience, and a supportive learning pace so every student can achieve excellent results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-4 text-center">Our <span className="text-pink-400">Classes</span></h2>
          <p className="text-center text-zinc-400 mb-12">2-month comprehensive courses with flexible timing and certification</p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Tailoring Classes */}
            <div className="bg-zinc-950/70 rounded-2xl overflow-hidden border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1683728508271-b091e0c249e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx0cmFkaXRpb25hbCUyMGJsb3VzZSUyMHN0aXRjaGluZyUyMHRhaWxvcmluZ3xlbnwxfHx8fDE3Nzg4NjQzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Tailoring class"
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl mb-3">Tailoring Classes</h3>
                <p className="text-zinc-400 mb-4">
                  Master the art of professional tailoring from basic stitching to advanced garment construction.
                </p>
                <ul className="space-y-2 text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Pattern making and cutting
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Measurement techniques
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Professional finishing
                  </li>
                </ul>
              </div>
            </div>

            {/* Aari Embroidery Classes */}
            <div className="bg-zinc-950/70 rounded-2xl overflow-hidden border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1695668148100-987abc5841ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxlbWJyb2lkZXJ5JTIwZmFicmljJTIwYXJ0fGVufDF8fHx8MTc3ODg2NDM1OHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Aari embroidery"
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl mb-3">Aari Embroidery Classes</h3>
                <p className="text-zinc-400 mb-4">
                  Learn traditional Aari work from basic to advanced level, creating stunning embroidered designs.
                </p>
                <ul className="space-y-2 text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Basic Aari techniques
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Advanced motif design
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Bridal blouse embroidery
                  </li>
                </ul>
              </div>
            </div>

            {/* Hand Embroidery Classes */}
            <div className="bg-zinc-950/70 rounded-2xl overflow-hidden border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1592169138776-7c9211066fc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxlbWJyb2lkZXJ5JTIwZmFicmljJTIwYXJ0fGVufDF8fHx8MTc3ODg2NDM1OHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Hand embroidery"
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl mb-3">Hand Embroidery Classes</h3>
                <p className="text-zinc-400 mb-4">
                  Explore various hand embroidery techniques and create beautiful decorative pieces.
                </p>
                <ul className="space-y-2 text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Classic embroidery stitches
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Hoop art creation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">•</span>
                    Fabric painting techniques
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-4 text-center">Our <span className="text-pink-400">Services</span></h2>
          <p className="text-center text-zinc-400 mb-12">Expert stitching and embroidery services for all occasions</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <Scissors className="w-10 h-10 mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">All Types of Blouses</h3>
              <p className="text-zinc-400">Custom blouse stitching with perfect fit and finish</p>
            </div>

            <div className="p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <Scissors className="w-10 h-10 mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Maxi Dress Stitching</h3>
              <p className="text-zinc-400">Elegant and comfortable maxi dress designs</p>
            </div>

            <div className="p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <Sparkles className="w-10 h-10 mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Simple Aari Blouse</h3>
              <p className="text-zinc-400">Beautiful Aari embroidered blouses for everyday wear</p>
            </div>

            <div className="p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <Heart className="w-10 h-10 mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Wedding Bridal Blouse</h3>
              <p className="text-zinc-400">Exquisite bridal blouses with intricate embroidery</p>
            </div>

            <div className="p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <Sparkles className="w-10 h-10 mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Embroidery Hoop Art</h3>
              <p className="text-zinc-400">Decorative wall hangings with beautiful embroidery</p>
            </div>

            <div className="p-6 bg-zinc-950/70 rounded-xl border border-pink-700/20 hover:border-pink-400/50 transition-all shadow-lg">
              <Sparkles className="w-10 h-10 mb-4 text-pink-400" />
              <h3 className="text-xl mb-2">Fabric Painting Art</h3>
              <p className="text-zinc-400">Custom fabric painted wall hangings and decor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-4 text-center">Our <span className="text-pink-400">Work</span></h2>
          <p className="text-center text-zinc-400 mb-12">A showcase of our embroidery and tailoring creations</p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="group relative h-80 rounded-xl overflow-hidden border border-zinc-800">
              <ImageWithFallback
                src={gallery1}
                alt="Gallery item 1"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <a
                href={galleryDriveLink}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-x-0 bottom-4 mx-auto w-max rounded-full bg-pink-500/95 px-4 py-2 text-sm font-semibold text-white shadow-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                See more
              </a>
            </div>
            <div className="group relative h-80 rounded-xl overflow-hidden border border-zinc-800">
              <ImageWithFallback
                src={gallery2}
                alt="Gallery item 2"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <a
                href={galleryDriveLink}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-x-0 bottom-4 mx-auto w-max rounded-full bg-pink-500/95 px-4 py-2 text-sm font-semibold text-white shadow-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                See more
              </a>
            </div>
            <div className="group relative h-80 rounded-xl overflow-hidden border border-zinc-800">
              <ImageWithFallback
                src={gallery3}
                alt="Gallery item 3"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <a
                href={galleryDriveLink}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-x-0 bottom-4 mx-auto w-max rounded-full bg-pink-500/95 px-4 py-2 text-sm font-semibold text-white shadow-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                See more
              </a>
            </div>
            <div className="group relative h-80 rounded-xl overflow-hidden border border-zinc-800">
              <ImageWithFallback
                src={gallery4}
                alt="Gallery item 4"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <a
                href={galleryDriveLink}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-x-0 bottom-4 mx-auto w-max rounded-full bg-pink-500/95 px-4 py-2 text-sm font-semibold text-white shadow-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                See more
              </a>
            </div>
            <div className="group relative h-80 rounded-xl overflow-hidden border border-zinc-800">
              <ImageWithFallback
                src={gallery5}
                alt="Gallery item 5"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <a
                href={galleryDriveLink}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-x-0 bottom-4 mx-auto w-max rounded-full bg-pink-500/95 px-4 py-2 text-sm font-semibold text-white shadow-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                See more
              </a>
            </div>
            <div className="group relative h-80 rounded-xl overflow-hidden border border-zinc-800">
              <ImageWithFallback
                src={gallery6}
                alt="Gallery item 6"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <a
                href={galleryDriveLink}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-x-0 bottom-4 mx-auto w-max rounded-full bg-pink-500/95 px-4 py-2 text-sm font-semibold text-white shadow-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                See more
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-4 text-center">Get in <span className="text-pink-400">Touch</span></h2>
          <p className="text-center text-zinc-400 mb-12 max-w-2xl mx-auto">Ready to start your journey? Contact us today and receive a quick WhatsApp notification with your details automatically.</p>

          {submitted && (
            <div id="contact-thankyou" className="mb-10 rounded-3xl border border-pink-500/30 bg-pink-500/10 p-6 text-pink-100 shadow-xl">
              <p className="text-lg font-medium">Thank you! Your message has been submitted and the page will update shortly.</p>
            </div>
          )}

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1 space-y-8">
              <div className="bg-zinc-950/80 p-8 rounded-3xl border border-pink-700/20 shadow-xl">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-pink-400 mt-1" />
                    <div>
                      <h3 className="text-xl mb-2">Phone</h3>
                      <a href="tel:6382194871" className="text-zinc-300 hover:text-pink-300 transition-colors">
                        6382194871
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-pink-400 mt-1" />
                    <div>
                      <h3 className="text-xl mb-2">Location</h3>
                      <p className="text-zinc-400">
                        ASV Complex<br />
                        GH Opposite<br />
                        Tharangambadi, Tamil Nadu
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-950/80 p-8 rounded-3xl border border-pink-700/20 shadow-xl">
                <h3 className="text-2xl mb-6">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-zinc-300">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="mt-1 bg-zinc-900 border-zinc-700 text-zinc-100"
                      required
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-sm text-red-400">{formErrors.name}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-zinc-300">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="mt-1 bg-zinc-900 border-zinc-700 text-zinc-100"
                      required
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-sm text-red-400">{formErrors.email}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-zinc-300">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Your Phone Number"
                      className="mt-1 bg-zinc-900 border-zinc-700 text-zinc-100"
                      required
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-sm text-red-400">{formErrors.phone}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-zinc-300">Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your inquiry..."
                      className="mt-1 bg-zinc-900 border-zinc-700 text-zinc-100 min-h-[120px]"
                      required
                    />
                    {formErrors.message && (
                      <p className="mt-1 text-sm text-red-400">{formErrors.message}</p>
                    )}
                  </div>
                  {formErrors.submit && (
                    <p className="text-sm text-red-400 mb-2">{formErrors.submit}</p>
                  )}
                  <Button type="submit" disabled={submitting} className="w-full bg-pink-500 hover:bg-pink-600 text-black">
                    <Send className="w-4 h-4 mr-2" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-8">
              <div className="rounded-3xl overflow-hidden border border-pink-700/20 h-80 shadow-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62548.45098567193!2d79.79876837431643!3d11.029869600000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab5c8f8e84c3b%3A0x3e2d4c84c4f8c8c8!2sTharangambadi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sharmi AARI Designer Location"
                />
              </div>

              <div className="bg-zinc-950/80 p-8 rounded-3xl border border-pink-700/20 shadow-xl">
                <h3 className="text-2xl mb-6">Why Learn With Us?</h3>
                <ul className="space-y-4 text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">✓</span>
                    2-month comprehensive courses
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">✓</span>
                    Flexible timing options
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">✓</span>
                    Certificate upon completion
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">✓</span>
                    Basic to advanced level training
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-400 mt-1">✓</span>
                    Expert personalized guidance
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#1ebe5f] text-black p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50"
        aria-label="Contact via WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.47-.148-.669.149-.198.297-.767.967-.94 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.174.198-.298.297-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.488-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.414-.074-.124-.27-.198-.567-.347zm-5.45 7.583h-.002c-4.97 0-9.01-4.04-9.01-9.01s4.04-9.01 9.01-9.01 9.01 4.04 9.01 9.01-4.04 9.01-9.01 9.01zm0-16.494c-4.12 0-7.485 3.366-7.485 7.485 0 1.317.346 2.49.95 3.524l-1.01 3.705 3.797-1.004c1.006.55 2.115.84 3.18.84 4.12 0 7.486-3.366 7.486-7.486s-3.366-7.486-7.486-7.486z" />
        </svg>
      </button>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-pink-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-zinc-400">
          <p>© 2026 Sharmi AARI Designer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
