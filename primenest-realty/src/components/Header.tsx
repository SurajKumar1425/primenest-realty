import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Phone } from 'lucide-react';

interface HeaderProps {
  onOpenBookingModal: () => void;
}

export default function Header({ onOpenBookingModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Properties', href: '#properties' },
    { name: 'About', href: '#about' },
    { name: 'Agents', href: '#agents' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-[0_4px_30px_rgba(30,58,138,0.03)] border-b border-gray-100/60 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          id="header-brand-logo"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center space-x-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-accent bg-luxury-navy text-white transition-all duration-300 group-hover:bg-gold-accent group-hover:text-luxury-navy">
            <span className="font-serif text-lg font-light tracking-widest text-gold-accent group-hover:text-luxury-navy">PM</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-serif text-xl tracking-[0.15em] uppercase transition-colors duration-300 ${scrolled ? 'text-luxury-navy' : 'text-white'}`}>
              PRIME<span className="text-gold-accent">NEST</span>
            </span>
            <span className={`font-sans text-[0.6rem] tracking-[0.3em] uppercase transition-colors duration-300 ${scrolled ? 'text-gray-500' : 'text-gray-300'}`}>
              REALTY
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`font-sans text-xs font-medium tracking-widest uppercase transition-all duration-300 relative py-1 group ${
                scrolled ? 'text-gray-700 hover:text-luxury-navy' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop Action Button */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href="tel:+15559003882"
            className={`flex items-center space-x-1.5 font-sans text-xs font-semibold tracking-widest transition-colors duration-300 ${
              scrolled ? 'text-luxury-navy' : 'text-white'
            }`}
          >
            <Phone className="h-4.5 w-4.5 text-gold-accent" />
            <span>+1 (555) PRIVACY</span>
          </a>
          <button
            id="desktop-schedule-visit-btn"
            onClick={onOpenBookingModal}
            className="group flex items-center space-x-2 rounded-full border border-gold-accent bg-gold-accent/10 px-6 py-2.5 font-sans text-xs font-semibold tracking-widest uppercase text-gold-accent transition-all duration-300 hover:bg-gold-accent hover:text-luxury-navy cursor-pointer"
          >
            <Calendar className="h-4 w-4" />
            <span>Schedule Visit</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex lg:hidden items-center justify-center p-2 rounded-md transition-colors"
          style={{ color: scrolled ? '#1E3A8A' : '#FFFFFF' }}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-charcoal-dark border-b border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm font-semibold tracking-widest uppercase text-white/80 hover:text-gold-accent transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-6 border-t border-white/10 flex flex-col space-y-4">
                <a
                  href="tel:+15559003882"
                  className="flex items-center space-x-2 font-sans text-xs font-medium text-white/70 hover:text-gold-accent transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold-accent" />
                  <span>+1 (555) PRIVACY</span>
                </a>
                <button
                  id="mobile-schedule-visit-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBookingModal();
                  }}
                  className="w-full flex items-center justify-center space-x-2 rounded-full border border-gold-accent bg-gold-accent py-3 font-sans text-xs font-bold tracking-widest uppercase text-luxury-navy transition-all hover:bg-white hover:text-luxury-navy"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Schedule Visit</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
