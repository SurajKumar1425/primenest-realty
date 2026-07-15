import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, MapPin, DollarSign, BedDouble, Bath, Maximize2,
  ChevronLeft, ChevronRight, Star, Phone, Mail, Calendar, ArrowRight,
  Clock, User, ShieldCheck, Scale, Headset, Percent, Landmark,
  MessageSquare, ArrowUp, CheckCircle2, Building2, Grid, HelpCircle,
  Briefcase, Send, Check, X
} from 'lucide-react';

// Data & Types
import { PROPERTIES, AGENTS, TESTIMONIALS, BLOGS, ABOUT_OFFICE_IMAGE } from './data';
import { Property, Agent, Testimonial, BlogPost } from './types';

// Custom Components
import Preloader from './components/Preloader';
import Header from './components/Header';
import PropertyCard from './components/PropertyCard';
import PropertyDetailsModal from './components/PropertyDetailsModal';
import CompareDrawer from './components/CompareDrawer';
import TourModal from './components/TourModal';
import BlogReaderModal from './components/BlogReaderModal';

export default function App() {
  // Modal & Popup States
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  // Property Filters & Search State
  const [searchLocation, setSearchLocation] = useState('All');
  const [searchType, setSearchType] = useState('All');
  const [searchBudget, setSearchBudget] = useState('All');

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [maxPrice, setMaxPrice] = useState(50000000);
  const [minBedrooms, setMinBedrooms] = useState(0);

  // Compare List State (Max 3)
  const [comparedProperties, setComparedProperties] = useState<Property[]>([]);

  // Testimonial Slider Index
  const [currentTestimonialIdx, setCurrentTestimonialIdx] = useState(0);

  // Contact Form States
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Newsletter Subscription
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // WhatsApp Floating Drawer State
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [whatsappSent, setWhatsappSent] = useState(false);

  // Back to Top visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  // FAQ Accordion State (Index of open accordion, null if all closed)
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter properties dynamically
  const filteredProperties = PROPERTIES.filter((property) => {
    // Top Hero Search Filters
    if (searchLocation !== 'All' && !property.location.toLowerCase().includes(searchLocation.toLowerCase())) {
      return false;
    }
    if (searchType !== 'All' && property.category !== searchType) {
      return false;
    }
    if (searchBudget !== 'All') {
      const budgetNum = parseInt(searchBudget.replace(/[^0-9]/g, ''), 10);
      if (property.numericPrice > budgetNum) return false;
    }

    // Grid Category Filter Tabs
    if (activeCategory !== 'All' && property.category !== activeCategory) {
      return false;
    }

    // Grid Search Inputs & Sliders
    if (searchKeyword && !property.name.toLowerCase().includes(searchKeyword.toLowerCase()) && !property.location.toLowerCase().includes(searchKeyword.toLowerCase())) {
      return false;
    }
    if (property.numericPrice > maxPrice) {
      return false;
    }
    if (property.bedrooms < minBedrooms) {
      return false;
    }

    return true;
  });

  // Handle Compare toggle
  const handleToggleCompare = (property: Property) => {
    const isAlreadyAdded = comparedProperties.some((p) => p.id === property.id);
    if (isAlreadyAdded) {
      setComparedProperties(comparedProperties.filter((p) => p.id !== property.id));
    } else {
      if (comparedProperties.length >= 3) {
        alert('You can compare a maximum of 3 properties side-by-side.');
        return;
      }
      setComparedProperties([...comparedProperties, property]);
    }
  };

  // Triggered when client searches from top hero bar
  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const propertiesGrid = document.querySelector('#properties-explore');
    if (propertiesGrid) {
      propertiesGrid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle contact submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactPhone) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
    }, 2000);
  };

  // Handle newsletter signup
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 2000);
  };

  // WhatsApp simulated submit
  const handleWhatsappSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsappMessage) return;
    setWhatsappSent(true);
    setTimeout(() => {
      setWhatsappMessage('');
      setWhatsappSent(false);
      setWhatsappOpen(false);
    }, 1500);
  };

  // Scroll to Top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const faqItems = [
    {
      q: 'How does PrimeNest Realty secure properties off-market?',
      a: 'Through our ultra-exclusive, generational relationships with private family offices, trust attorneys, and institutional banks, over 65% of our high-value property catalog is sourced and structured completely off-market. This guarantees total anonymity and prevents public pricing speculation.'
    },
    {
      q: 'Do you offer international concierge for foreign asset acquisitions?',
      a: 'Absolutely. PrimeNest serves a global elite client-base. We coordinate comprehensive armored Chauffeur transport, private flight clearance, and pre-grade legal support in multiple jurisdictions, facilitating border-free asset acquisition.'
    },
    {
      q: 'Can I structure a purchase through a private Trust or holding shell?',
      a: 'We specialize in private capital protection structures. Our expert legal advisory panel works alongside your family office to draft secure NDAs and facilitate holdings acquisitions that keep physical owners entirely unregistered from public municipal databases.'
    },
    {
      q: 'What is the private helicopter site tour requirements?',
      a: 'For signature properties fitted with approved landing decks, private heli-ins can be requested through our booking console. Clients must provide active security clearances and coordinate scheduling with our Senior Logistics Coordinator 48 hours in advance.'
    }
  ];

  return (
    <div className="relative font-sans antialiased text-charcoal-dark min-h-screen bg-white">
      {/* 1. Preloader Screen */}
      <Preloader />

      {/* 2. Header Stick Navigation */}
      <Header onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* 3. HERO SECTION (Full-Screen Luxury Background) */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-charcoal-dark">
        {/* Immersive twilight background */}
        <div className="absolute inset-0 bg-black/45 z-10" />
        <img
          src={PROPERTIES[0].image}
          alt="Luxury Villa Background"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-subtle-zoom brightness-90"
        />

        {/* Floating gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-transparent to-black/30 z-10" />

        <div className="relative z-20 max-w-5xl mx-auto text-center px-6 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            {/* Elegant Monogram Tagline */}
            <span className="rounded-full border border-gold-accent/40 bg-white/5 backdrop-blur-sm px-5 py-2 font-sans text-xs font-semibold tracking-[0.3em] uppercase text-gold-accent mb-6">
              PrimeNest &bull; Private Portfolio
            </span>

            {/* Giant Title */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-extralight tracking-tight text-white leading-tight">
              Luxury Living <br />
              <span className="font-semibold italic font-serif text-gold-accent">Starts Here</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-sm sm:text-base md:text-lg text-gray-300 font-sans font-light tracking-wide max-w-2xl leading-relaxed">
              Discover premium apartments, villas, penthouses, and commercial spaces in the world's most coveted locations. Built with architectural excellence and structured for absolute privacy.
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4.5 w-full justify-center items-center">
              <a
                href="#properties-explore"
                id="hero-browse-properties-btn"
                className="w-full sm:w-auto rounded-full bg-gold-accent hover:bg-white text-luxury-navy hover:text-luxury-navy px-8 py-4 font-sans text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(212,175,55,0.25)] text-center cursor-pointer"
              >
                Browse Properties
              </a>
              <button
                id="hero-book-consultation-btn"
                onClick={() => setBookingModalOpen(true)}
                className="w-full sm:w-auto rounded-full border border-white/60 bg-white/5 backdrop-blur-xs hover:bg-white hover:text-luxury-navy px-8 py-4 font-sans text-xs font-bold tracking-widest uppercase text-white transition-all duration-300 text-center cursor-pointer"
              >
                Book Free Consultation
              </button>
            </div>

            {/* SEARCH PROPERTY BAR (Immersive Floating Form) */}
            <motion.form
              onSubmit={handleHeroSearchSubmit}
              id="hero-search-bar"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-16 w-full max-w-4xl rounded-2xl md:rounded-full bg-white/95 backdrop-blur-sm p-4 sm:p-5.5 md:p-3 shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 flex flex-col md:flex-row items-center gap-4 text-left"
            >
              {/* Location Select */}
              <div className="w-full md:w-1/3 px-4 py-2 flex items-center gap-3 md:border-r border-gray-100">
                <MapPin className="h-5 w-5 text-gold-accent shrink-0" />
                <div className="flex-1">
                  <span className="block font-sans text-[0.6rem] font-bold tracking-widest text-gray-400 uppercase">Desired Region</span>
                  <select
                    id="hero-search-location"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full bg-transparent font-sans text-xs font-bold text-luxury-navy outline-none border-none mt-0.5 cursor-pointer"
                  >
                    <option value="All">All Locations</option>
                    <option value="Monaco">Monaco</option>
                    <option value="Manhattan">Manhattan, NY</option>
                    <option value="Aspen">Aspen, CO</option>
                    <option value="Saint-Tropez">Saint-Tropez, France</option>
                    <option value="Tokyo">Tokyo, Japan</option>
                    <option value="Beverly Hills">Beverly Hills, CA</option>
                  </select>
                </div>
              </div>

              {/* Property Type Select */}
              <div className="w-full md:w-1/3 px-4 py-2 flex items-center gap-3 md:border-r border-gray-100">
                <Building2 className="h-5 w-5 text-gold-accent shrink-0" />
                <div className="flex-1">
                  <span className="block font-sans text-[0.6rem] font-bold tracking-widest text-gray-400 uppercase">Property Type</span>
                  <select
                    id="hero-search-type"
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                    className="w-full bg-transparent font-sans text-xs font-bold text-luxury-navy outline-none border-none mt-0.5 cursor-pointer"
                  >
                    <option value="All">All Categories</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Luxury Villa">Luxury Villa</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Commercial Space">Commercial Space</option>
                    <option value="Plot">Plot</option>
                    <option value="Farmhouse">Farmhouse</option>
                  </select>
                </div>
              </div>

              {/* Budget Limit Select */}
              <div className="w-full md:w-1/3 px-4 py-2 flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-gold-accent shrink-0" />
                <div className="flex-1">
                  <span className="block font-sans text-[0.6rem] font-bold tracking-widest text-gray-400 uppercase">Maximum Budget</span>
                  <select
                    id="hero-search-budget"
                    value={searchBudget}
                    onChange={(e) => setSearchBudget(e.target.value)}
                    className="w-full bg-transparent font-sans text-xs font-bold text-luxury-navy outline-none border-none mt-0.5 cursor-pointer"
                  >
                    <option value="All">Any Price Limit</option>
                    <option value="$10,000,000">Under $10,000,000</option>
                    <option value="$20,000,000">Under $20,000,000</option>
                    <option value="$30,000,000">Under $30,000,000</option>
                    <option value="$50,000,000">Under $50,000,000</option>
                  </select>
                </div>
              </div>

              {/* Action Button */}
              <button
                id="hero-search-submit-btn"
                type="submit"
                className="w-full md:w-auto flex h-13 md:h-12 w-full md:w-12 items-center justify-center rounded-full bg-luxury-navy hover:bg-gold-accent text-white transition-colors cursor-pointer shrink-0"
              >
                <Search className="h-5 w-5" />
              </button>
            </motion.form>
          </motion.div>
        </div>
      </section>

      {/* 4. STATISTICS COUNTER SECTION */}
      <section className="py-12 bg-charcoal-dark text-white border-y border-white/5 relative z-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" id="statistics-grid">
            <div className="flex flex-col items-center">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-gold-accent">1,500+</span>
              <span className="mt-2 font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-gray-400">Properties Sold</span>
            </div>
            <div className="flex flex-col items-center border-l border-white/10">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-gold-accent">500+</span>
              <span className="mt-2 font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-gray-400">Happy Families</span>
            </div>
            <div className="flex flex-col items-center border-l border-white/10">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-gold-accent">20+</span>
              <span className="mt-2 font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-gray-400">Years Experience</span>
            </div>
            <div className="flex flex-col items-center border-l border-white/10">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-gold-accent">100%</span>
              <span className="mt-2 font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-gray-400">Verified Listings</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EXPLORE PROPERTIES & PORTFOLIO FILTERS */}
      <section id="properties" className="py-24 bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8" id="properties-explore">
          
          {/* Header titles */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">Curated Selection</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-luxury-navy">
              Featured <span className="font-serif italic font-medium">Bespoke Properties</span>
            </h2>
            <p className="mt-4.5 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
              Filter through our signature estates, modern skyscrapers, and raw developmental plots across key world-class markets.
            </p>
          </div>

          {/* Tab-based category selectors */}
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-gray-200 pb-6 mb-10" id="property-category-tabs">
            {['All', 'Apartment', 'Luxury Villa', 'Penthouse', 'Commercial Space', 'Plot', 'Farmhouse'].map((cat) => (
              <button
                key={cat}
                id={`tab-category-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 font-sans text-xs font-semibold tracking-widest uppercase transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-luxury-navy text-white shadow-md border border-luxury-navy'
                    : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-200'
                }`}
              >
                {cat === 'All' ? 'All Properties' : cat + 's'}
              </button>
            ))}
          </div>

          {/* ADVANCED INNER FILTERS CARD (Search bar, sliders, bed selectors) */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.01)] mb-12 flex flex-col md:flex-row items-center justify-between gap-6" id="advanced-search-grid">
            {/* Keyword Search field */}
            <div className="w-full md:w-1/3 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                id="filter-keyword-input"
                type="text"
                placeholder="Search by name or location..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full rounded-full border border-gray-200 bg-gray-50/50 pl-10 pr-4.5 py-2.5 text-xs font-semibold text-luxury-navy outline-none focus:border-gold-accent focus:bg-white"
              />
            </div>

            {/* Price Cap limits slider */}
            <div className="w-full md:w-1/3 flex flex-col">
              <div className="flex items-center justify-between font-sans text-[0.65rem] font-bold text-gray-400 uppercase mb-2">
                <label>Maximum Budget Cap</label>
                <span className="text-luxury-navy font-semibold">${(maxPrice / 1000000).toFixed(1)}M</span>
              </div>
              <input
                id="filter-max-price-range"
                type="range"
                min={5000000}
                max={50000000}
                step={2500000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-gold-accent"
              />
            </div>

            {/* Bedrooms selector */}
            <div className="w-full md:w-1/4 flex items-center justify-between md:justify-end gap-3.5">
              <span className="font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase">Bedrooms</span>
              <div className="flex bg-gray-100 rounded-full p-1 border border-gray-200" id="filter-bedrooms-selectors">
                {[0, 3, 5, 6].map((num) => (
                  <button
                    key={num}
                    id={`btn-beds-filter-${num}`}
                    onClick={() => setMinBedrooms(num)}
                    className={`h-8 w-8 rounded-full font-sans text-xs font-bold transition-all cursor-pointer ${
                      minBedrooms === num ? 'bg-luxury-navy text-white shadow-sm' : 'text-gray-500 hover:text-luxury-navy'
                    }`}
                  >
                    {num === 0 ? 'All' : `${num}+`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Properties Grid */}
          <AnimatePresence mode="popLayout">
            {filteredProperties.length > 0 ? (
              <motion.div
                id="properties-grid-layout"
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              >
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onSelect={(p) => setSelectedProperty(p)}
                    onToggleCompare={handleToggleCompare}
                    isCompared={comparedProperties.some((p) => p.id === property.id)}
                    canCompare={comparedProperties.length < 3}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                id="no-properties-fallback"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 border border-dashed border-gray-200 rounded-3xl bg-white"
              >
                <span className="inline-block font-sans text-xs font-bold tracking-widest text-gold-accent uppercase bg-gold-accent/10 px-4 py-1.5 rounded-full">Zero Matches Found</span>
                <h4 className="mt-3.5 font-serif text-2xl font-light text-luxury-navy">No Properties Match Selection</h4>
                <p className="mt-2.5 font-sans text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                  Adjust your sliders, categories, or keywords to unlock available listings, or connect directly with our dispatch advisors.
                </p>
                <button
                  id="reset-filters-btn"
                  onClick={() => {
                    setSearchLocation('All');
                    setSearchType('All');
                    setSearchBudget('All');
                    setActiveCategory('All');
                    setSearchKeyword('');
                    setMaxPrice(50000000);
                    setMinBedrooms(0);
                  }}
                  className="mt-6 rounded-full bg-luxury-navy hover:bg-gold-accent text-white hover:text-luxury-navy px-6 py-2.5 font-sans text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* 6. WHY CHOOSE US (Premium Core Values) */}
      <section className="py-24 bg-charcoal-dark text-white border-t border-white/5 relative z-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">Institutional Caliber</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white">
              Why Discerning Buyers <span className="font-serif italic font-medium text-gold-accent">Choose PrimeNest</span>
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
              We coordinate transaction networks under global financial compliance, protecting capital while securing trophy real estate assets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="why-choose-us-cards">
            {/* Card 1 */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 backdrop-blur-xs hover:border-gold-accent/30 hover:bg-white/10 transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-accent/10 text-gold-accent border border-gold-accent/30 mb-5">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h4 className="font-serif text-lg font-medium text-white">Verified Properties</h4>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-gray-400 font-light">
                Every structure in our portfolio is thoroughly vetted for safety, financial compliance, and geological stability.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 backdrop-blur-xs hover:border-gold-accent/30 hover:bg-white/10 transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-accent/10 text-gold-accent border border-gold-accent/30 mb-5">
                <MapPin className="h-6 w-6" />
              </div>
              <h4 className="font-serif text-lg font-medium text-white">Best Locations</h4>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-gray-400 font-light">
                We gain exclusive off-market access to private promontories, high-end high rises, and historically secure coastal shores.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 backdrop-blur-xs hover:border-gold-accent/30 hover:bg-white/10 transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-accent/10 text-gold-accent border border-gold-accent/30 mb-5">
                <Percent className="h-6 w-6" />
              </div>
              <h4 className="font-serif text-lg font-medium text-white">Transparent Pricing</h4>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-gray-400 font-light">
                Clear transactions with no surprise fees. We negotiate directly at absolute market bounds for fair values.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 backdrop-blur-xs hover:border-gold-accent/30 hover:bg-white/10 transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-accent/10 text-gold-accent border border-gold-accent/30 mb-5">
                <Briefcase className="h-6 w-6" />
              </div>
              <h4 className="font-serif text-lg font-medium text-white">Expert Advisors</h4>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-gray-400 font-light">
                Managing executive directors with decades of cross-border real estate and financial asset experience.
              </p>
            </div>

            {/* Card 5 */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 backdrop-blur-xs hover:border-gold-accent/30 hover:bg-white/10 transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-accent/10 text-gold-accent border border-gold-accent/30 mb-5">
                <Landmark className="h-6 w-6" />
              </div>
              <h4 className="font-serif text-lg font-medium text-white">Home Loan Assistance</h4>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-gray-400 font-light">
                We coordinate complex financial packaging with elite private banks and global asset managers.
              </p>
            </div>

            {/* Card 6 */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 backdrop-blur-xs hover:border-gold-accent/30 hover:bg-white/10 transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-accent/10 text-gold-accent border border-gold-accent/30 mb-5">
                <Scale className="h-6 w-6" />
              </div>
              <h4 className="font-serif text-lg font-medium text-white">Legal Support</h4>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-gray-400 font-light">
                Complete trust structuring, non-disclosure compliance, and private registration support handled internally.
              </p>
            </div>

            {/* Card 7 */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 backdrop-blur-xs hover:border-gold-accent/30 hover:bg-white/10 transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-accent/10 text-gold-accent border border-gold-accent/30 mb-5">
                <Headset className="h-6 w-6" />
              </div>
              <h4 className="font-serif text-lg font-medium text-white">24/7 Dedicated Support</h4>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-gray-400 font-light">
                A personal concierge remains online around-the-clock for security details and private travel clearances.
              </p>
            </div>

            {/* Card 8 */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-6 backdrop-blur-xs hover:border-gold-accent/30 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between border-dashed">
              <div className="mt-2">
                <h5 className="font-serif text-gold-accent text-base font-semibold">Have Unique Parameters?</h5>
                <p className="font-sans text-[0.68rem] text-gray-400 mt-1">Our portfolio team can launch a bespoke off-market acquisition sweep on your behalf.</p>
              </div>
              <button
                id="trigger-bespoke-acquisition-btn"
                onClick={() => setBookingModalOpen(true)}
                className="mt-4 rounded-full border border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-luxury-navy px-4 py-2 font-sans text-[0.65rem] font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"
              >
                Inquire Bespoke Sweep
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 7. ABOUT US (Immersive Company Story, Mission, Vision) */}
      <section id="about" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side: Photo with Gold Framing */}
            <div className="relative">
              <div className="absolute inset-0 border border-gold-accent rounded-3xl translate-x-4 translate-y-4 -z-10" />
              <div className="aspect-16/10 rounded-3xl overflow-hidden bg-gray-50 shadow-xl border border-gray-100">
                <img
                  src={ABOUT_OFFICE_IMAGE}
                  alt="PrimeNest Corporate Office Lobby"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Float Badge */}
              <div className="absolute -bottom-6 -right-6 rounded-2xl bg-luxury-navy p-5 shadow-lg border border-gold-accent/20 text-white max-w-xs hidden sm:block">
                <span className="font-serif text-3xl font-light text-gold-accent">Awwwards</span>
                <span className="block font-sans text-[0.55rem] font-bold tracking-widest uppercase text-gray-300 mt-1">Best Luxury Agency 2026</span>
              </div>
            </div>

            {/* Right Side: Text Narrative */}
            <div className="space-y-6">
              <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">About PrimeNest</span>
              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-luxury-navy leading-tight">
                Architects of <span className="font-serif italic font-medium">Exceptional Acquisitions</span>
              </h3>
              
              <p className="font-sans text-xs sm:text-sm leading-relaxed text-gray-600 font-light">
                Established as an executive advisory boutique, PrimeNest Realty has grown to represent the highest tier of real estate luxury globally. We cater specifically to high-net-worth families, tech founders, and private trusts who look for absolute precision in architectural quality and structural privacy.
              </p>

              {/* Mission & Vision Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                <div>
                  <h5 className="font-serif text-base font-semibold text-luxury-navy flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-gold-accent" />
                    <span>Our Sovereign Mission</span>
                  </h5>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-gray-500 font-light">
                    To shield private capital and streamline cross-border asset acquisitions, matching world-class buyers with properties of historical value.
                  </p>
                </div>
                <div>
                  <h5 className="font-serif text-base font-semibold text-luxury-navy flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-gold-accent" />
                    <span>Our Strategic Vision</span>
                  </h5>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-gray-500 font-light">
                    To remain the global benchmark for secure, off-market, and highly customized premium real estate acquisitions, setting records in discrete luxury.
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <button
                  id="about-meet-agents-btn"
                  onClick={() => {
                    const el = document.querySelector('#agents');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group flex items-center space-x-2 rounded-full bg-luxury-navy hover:bg-gold-accent hover:text-luxury-navy px-8 py-3.5 font-sans text-xs font-bold tracking-widest uppercase text-white transition-all cursor-pointer"
                >
                  <span>Connect With Our Managing Directors</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. OUR AGENTS SECTION */}
      <section id="agents" className="py-24 bg-gray-50/40 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">Discretion & Mastery</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-luxury-navy">
              Our Senior <span className="font-serif italic font-medium">Portfolio Directors</span>
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
              Highly specialized expert advisors representing billions in cumulative career transaction volumes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="agents-grid">
            {AGENTS.map((agent) => (
              <div
                key={agent.id}
                id={`agent-card-${agent.id}`}
                className="group relative rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-all duration-300 text-center"
              >
                {/* Agent Photo */}
                <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full border-2 border-gold-accent mb-6 bg-gray-50 shadow-inner">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Info */}
                <h4 className="font-serif text-lg font-semibold text-luxury-navy group-hover:text-gold-accent transition-colors duration-200">{agent.name}</h4>
                <span className="text-xs font-sans text-gold-accent font-semibold tracking-wide block mt-0.5">{agent.role}</span>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 border-y border-gray-100 py-3 mt-5 text-gray-500">
                  <div className="text-center">
                    <span className="block text-[0.6rem] font-bold tracking-widest uppercase text-gray-400">Experience</span>
                    <span className="font-sans text-xs font-bold text-gray-700">{agent.experience}</span>
                  </div>
                  <div className="text-center border-l border-gray-100">
                    <span className="block text-[0.6rem] font-bold tracking-widest uppercase text-gray-400">Listings Active</span>
                    <span className="font-sans text-xs font-bold text-gray-700">{agent.listingsCount} Properties</span>
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <span className="block text-[0.55rem] font-bold tracking-widest uppercase text-gray-400 mb-1">Specialization</span>
                  <span className="font-sans text-xs font-semibold text-luxury-navy">{agent.specialization}</span>
                </div>

                {/* Call to action */}
                <button
                  id={`contact-agent-btn-${agent.id}`}
                  onClick={() => setBookingModalOpen(true)}
                  className="w-full mt-6 rounded-full border border-gray-200 hover:border-gold-accent bg-gray-50 hover:bg-gold-accent/10 py-2.5 font-sans text-xs font-bold tracking-widest uppercase text-gray-600 hover:text-gold-accent transition-all cursor-pointer"
                >
                  Schedule Private Briefing
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. PROJECT GALLERY SECTION (Modern Grid Layout) */}
      <section id="gallery" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">Visual Mastery</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-luxury-navy">
              The <span className="font-serif italic font-medium">Luxury Gallery Grid</span>
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
              Explore dynamic, high-fidelity drone scans and premium architectural snapshots of our sovereign collections.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" id="project-gallery-grid">
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl bg-gray-100 aspect-16/10">
              <img
                src={PROPERTIES[0].image}
                alt="Signature Villa"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <span className="font-sans text-[0.6rem] font-bold text-gold-accent uppercase tracking-widest">Monaco Collection</span>
                  <h5 className="font-serif text-lg text-white font-medium mt-0.5">The Lumina Pavilion</h5>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl bg-gray-100 aspect-4/3">
              <img
                src={PROPERTIES[1].image}
                alt="Sky Penthouse"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <span className="font-sans text-[0.6rem] font-bold text-gold-accent uppercase tracking-widest">Manhattan Core</span>
                  <h5 className="font-serif text-sm text-white font-medium mt-0.5">Aurelia Sky Penthouse</h5>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl bg-gray-100 aspect-4/3">
              <img
                src={PROPERTIES[2].image}
                alt="Aspen Cabin"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <span className="font-sans text-[0.6rem] font-bold text-gold-accent uppercase tracking-widest">Alpine Collection</span>
                  <h5 className="font-serif text-sm text-white font-medium mt-0.5">The Obsidian Cabin</h5>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl bg-gray-100 aspect-4/3">
              <img
                src={PROPERTIES[3].image}
                alt="Belvedere Estate"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <span className="font-sans text-[0.6rem] font-bold text-gold-accent uppercase tracking-widest">St. Tropez Collection</span>
                  <h5 className="font-serif text-sm text-white font-medium mt-0.5">The Belvedere Manor</h5>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl bg-gray-100 aspect-4/3">
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
                alt="Tokyo Tower Penthouse"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <span className="font-sans text-[0.6rem] font-bold text-gold-accent uppercase tracking-widest">Tokyo Hub</span>
                  <h5 className="font-serif text-sm text-white font-medium mt-0.5">The Eclipse Penthouse</h5>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 10. CLIENT TESTIMONIALS (Luxury Review Carousel) */}
      <section id="testimonials" className="py-24 bg-charcoal-dark text-white relative z-10 overflow-hidden border-t border-white/5">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center relative">
          
          <div className="max-w-2xl mx-auto mb-12">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">Discerning Voices</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-white">Client Testimonials</h2>
          </div>

          <div className="relative min-h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonialIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl flex flex-col items-center"
              >
                {/* Stars */}
                <div className="flex justify-center space-x-1.5 mb-6">
                  {Array.from({ length: TESTIMONIALS[currentTestimonialIdx].stars }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-gold-accent fill-gold-accent shrink-0" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-serif text-lg sm:text-xl md:text-2xl font-light text-gray-200 italic leading-relaxed px-4 md:px-8">
                  "{TESTIMONIALS[currentTestimonialIdx].comment}"
                </blockquote>

                {/* Client detail row */}
                <div className="mt-8 flex items-center space-x-3.5">
                  <div className="h-11 w-11 rounded-full overflow-hidden border border-gold-accent">
                    <img
                      src={TESTIMONIALS[currentTestimonialIdx].image}
                      alt={TESTIMONIALS[currentTestimonialIdx].name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <h5 className="font-serif text-sm font-semibold text-white">{TESTIMONIALS[currentTestimonialIdx].name}</h5>
                    <p className="font-sans text-[0.65rem] text-gray-400 font-semibold uppercase tracking-wider">
                      {TESTIMONIALS[currentTestimonialIdx].role} &bull; <span className="text-gold-accent">{TESTIMONIALS[currentTestimonialIdx].propertyBought}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Arrows */}
          <div className="flex justify-center space-x-3.5 mt-10">
            <button
              id="testimonial-prev-btn"
              onClick={() => setCurrentTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-gold-accent hover:text-luxury-navy hover:border-gold-accent text-white transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              id="testimonial-next-btn"
              onClick={() => setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-gold-accent hover:text-luxury-navy hover:border-gold-accent text-white transition-all cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>
      </section>

      {/* 11. PROCESS STEPPER SECTION (Choose -> Visit -> Document -> Move In) */}
      <section className="py-24 bg-gray-50/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">The Journey</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-luxury-navy">
              Seamless <span className="font-serif italic font-medium">Acquisition Process</span>
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
              Four streamlined structural stages guiding high-capital transactions from explore to absolute possession.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative" id="process-timeline">
            {/* Step 1 */}
            <div className="relative flex flex-col items-center text-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <span className="absolute -top-6 text-6xl font-serif font-extralight text-gold-accent/20">01</span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-luxury-navy text-white font-serif text-sm font-semibold border-2 border-gold-accent mb-4">1</div>
              <h4 className="font-serif text-base font-semibold text-luxury-navy">Choose Property</h4>
              <p className="mt-2 font-sans text-xs text-gray-500 leading-relaxed font-light">Explore our highly curated, confidential catalog or launch a customized search sweep on your behalf.</p>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col items-center text-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <span className="absolute -top-6 text-6xl font-serif font-extralight text-gold-accent/20">02</span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-luxury-navy text-white font-serif text-sm font-semibold border-2 border-gold-accent mb-4">2</div>
              <h4 className="font-serif text-base font-semibold text-luxury-navy">Schedule Visit</h4>
              <p className="mt-2 font-sans text-xs text-gray-500 leading-relaxed font-light">Coordinated private flights, Maybach chauffeur escorts, or on-screen VR walkthrough simulations at your leisure.</p>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col items-center text-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <span className="absolute -top-6 text-6xl font-serif font-extralight text-gold-accent/20">03</span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-luxury-navy text-white font-serif text-sm font-semibold border-2 border-gold-accent mb-4">3</div>
              <h4 className="font-serif text-base font-semibold text-luxury-navy">Documentation</h4>
              <p className="mt-2 font-sans text-xs text-gray-500 leading-relaxed font-light">Confidential Trust filings, direct escrow clearings, and rigorous local compliance coordinated in absolute privacy.</p>
            </div>

            {/* Step 4 */}
            <div className="relative flex flex-col items-center text-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <span className="absolute -top-6 text-6xl font-serif font-extralight text-gold-accent/20">04</span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold-accent text-luxury-navy font-serif text-sm font-bold border-2 border-luxury-navy mb-4">4</div>
              <h4 className="font-serif text-base font-semibold text-luxury-navy">Move Into Dream Home</h4>
              <p className="mt-2 font-sans text-xs text-gray-500 leading-relaxed font-light">Seamless key handover alongside our Senior Managing Partner with customized white-glove settlement services.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 12. EXCLUSIVES / BLOG SECTION (Real Estate Investment Tips, Guides, Trends) */}
      <section id="projects" className="py-24 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">Expertise & Strategy</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-luxury-navy">
              The PrimeNest <span className="font-serif italic font-medium">Bespoke Gazette</span>
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
              Professional advice and deep-dive publications on real estate portfolios, structures, and global trends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="blog-publications-grid">
            {BLOGS.map((blog) => (
              <div
                key={blog.id}
                id={`blog-card-${blog.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Photo */}
                <div className="aspect-16/10 overflow-hidden bg-gray-50">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content info */}
                <div className="p-6 flex flex-col flex-1">
                  <span className="font-sans text-[0.65rem] font-bold text-gold-accent uppercase tracking-widest block">{blog.category}</span>
                  <h4 className="mt-3.5 font-serif text-lg font-semibold text-luxury-navy group-hover:text-gold-accent transition-colors duration-200 line-clamp-2 leading-snug">
                    {blog.title}
                  </h4>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-gray-500 line-clamp-3 font-light">
                    {blog.excerpt}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-gray-50 text-[0.68rem] text-gray-400 font-semibold uppercase">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gold-accent" />
                      <span>{blog.readTime}</span>
                    </span>
                    
                    <button
                      id={`read-article-btn-${blog.id}`}
                      onClick={() => setSelectedBlog(blog)}
                      className="text-luxury-navy hover:text-gold-accent font-bold tracking-widest uppercase transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Read Publication</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 13. FAQ SECTION ACCORDION */}
      <section id="faq" className="py-24 bg-gray-50/40 border-y border-gray-100">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">Client Queries</span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-luxury-navy">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4" id="faq-accordions">
            {faqItems.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gray-100 bg-white p-5.5 shadow-sm transition-all duration-300"
              >
                <button
                  id={`faq-toggle-btn-${idx}`}
                  onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-serif text-base font-semibold text-luxury-navy hover:text-gold-accent transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <span className="text-gold-accent font-bold text-lg">{openFaqIdx === idx ? '−' : '+'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {openFaqIdx === idx && (
                    <motion.div
                      id={`faq-content-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4.5 pt-4.5 border-t border-gray-50 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 14. CONTACT & MAP SECTION */}
      <section id="contact" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Coordinates & Information */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-gold-accent">Contact Dispatches</span>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-luxury-navy leading-tight">
                  Arrange An <span className="font-serif italic font-medium">Executive Consult</span>
                </h3>
                <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                  Our dispatch lines are staffed 24 hours a day by senior managing directors. Request safe transport or private meetings securely.
                </p>
              </div>

              {/* Information Cards */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4 rounded-xl border border-gray-100 p-4 shadow-xs bg-gray-50/20">
                  <Phone className="h-5 w-5 text-gold-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-serif text-sm font-semibold text-luxury-navy">Secure Voice Dispatch</h5>
                    <p className="font-sans text-xs text-gray-600 mt-1">+1 (555) PRIVACY</p>
                    <span className="text-[0.65rem] text-gray-400 block">Sovereign NDA protection active</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 rounded-xl border border-gray-100 p-4 shadow-xs bg-gray-50/20">
                  <Mail className="h-5 w-5 text-gold-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-serif text-sm font-semibold text-luxury-navy">Encrypted Electronic Mail</h5>
                    <p className="font-sans text-xs text-gray-600 mt-1">dispatch@primenest.com</p>
                    <span className="text-[0.65rem] text-gray-400 block">PGP/SSL security layers configured</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 rounded-xl border border-gray-100 p-4 shadow-xs bg-gray-50/20">
                  <MapPin className="h-5 w-5 text-gold-accent shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-serif text-sm font-semibold text-luxury-navy">Primary Headquarters</h5>
                    <p className="font-sans text-xs text-gray-600 mt-1">742 Park Avenue, Penthouse Level, New York, NY</p>
                    <span className="text-[0.65rem] text-gray-400 block">Visits by pre-approved scheduling only</span>
                  </div>
                </div>
              </div>

              {/* STYLISH MINIMALIST GEOGRAPHIC LOCATOR SIMULATOR */}
              <div className="rounded-2xl border border-gray-200/60 bg-gray-50 p-4 shadow-inner relative overflow-hidden" id="geographic-locator">
                <div className="absolute inset-0 bg-charcoal-dark/10 pointer-events-none" />
                <div className="flex items-center justify-between border-b border-gray-200 pb-2.5 mb-3">
                  <span className="font-mono text-[0.6rem] text-gray-400">GEOGRAPHIC LOCATOR // NY</span>
                  <span className="h-2 w-2 rounded-full bg-gold-accent animate-ping" />
                </div>
                {/* Simulated map graphic using SVG */}
                <svg viewBox="0 0 400 150" className="w-full bg-white rounded-xl border border-gray-200/80">
                  <path d="M 0,20 L 400,20 M 0,60 L 400,60 M 0,100 L 400,100 M 0,140 L 400,140" stroke="#f1f5f9" strokeWidth="1.5" />
                  <path d="M 40,0 L 40,150 M 120,0 L 120,150 M 200,0 L 200,150 M 280,0 L 280,150 M 360,0 L 360,150" stroke="#f1f5f9" strokeWidth="1.5" />
                  <path d="M 0,40 C 100,50 150,110 400,120" stroke="#e2e8f0" strokeWidth="2.5" fill="none" />
                  <circle cx="210" cy="75" r="30" fill="#1E3A8A" fillOpacity="0.08" stroke="#1E3A8A" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="210" cy="75" r="5" fill="#D4AF37" />
                  <text x="220" y="80" className="font-serif text-[0.58rem] font-bold fill-luxury-navy uppercase">PrimeNest Hub</text>
                  <text x="10" y="140" className="font-sans text-[0.5rem] fill-gray-400">Map scale: 1 : 15,000</text>
                </svg>
              </div>
            </div>

            {/* Right Column: Premium Inquiry Form */}
            <div className="lg:col-span-7 bg-gray-50/50 rounded-3xl border border-gray-100 p-8 shadow-sm">
              <h4 className="font-serif text-lg font-semibold text-luxury-navy border-b border-gray-100 pb-3 mb-6">Confidential Registration Console</h4>

              {contactSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <CheckCircle2 className="h-14 w-14 text-gold-accent mb-4.5" />
                  <h5 className="font-serif text-xl font-semibold text-luxury-navy">Registration Logged Securely</h5>
                  <p className="mt-2.5 font-sans text-xs text-gray-500 leading-relaxed max-w-sm">
                    Thank you, your parameters have been logged in our off-market dispatch network. Senior Managing Partner Belmont will initiate PGP-encrypted connection within 2 business hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} id="confidential-contact-form" className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Your Full Name</label>
                      <input
                        id="contact-name-input"
                        type="text"
                        required
                        placeholder="Richard Mountbatten"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Direct Email Address</label>
                      <input
                        id="contact-email-input"
                        type="email"
                        required
                        placeholder="richard@mountbatten.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Direct Voice Line</label>
                    <input
                      id="contact-phone-input"
                      type="tel"
                      required
                      placeholder="+1 (555) 900-3882"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Acquisition Specs / Message</label>
                    <textarea
                      id="contact-message-input"
                      rows={4}
                      placeholder="Specify budget parameters, geographical desires, and any trust alignment structures needed..."
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent resize-none"
                    />
                  </div>

                  {/* Submission triggers */}
                  <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="font-sans text-[0.6rem] text-gray-400 max-w-sm leading-normal">
                      By submitting, you agree to allow PrimeNest to coordinate logistics and audit compliance parameters under sovereign NDAs.
                    </span>
                    <button
                      id="contact-submit-btn"
                      type="submit"
                      className="rounded-full bg-luxury-navy hover:bg-gold-accent hover:text-luxury-navy text-white px-8 py-3.5 font-sans text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-md"
                    >
                      <span>Transmit Parameters</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 15. BRAND FOOTER SECTION */}
      <footer className="bg-charcoal-dark text-white border-t border-white/5 pt-16 pb-12 relative z-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/5">
            {/* Column 1: Brand details */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-accent bg-luxury-navy text-white">
                  <span className="font-serif text-base font-light tracking-widest text-gold-accent">PM</span>
                </div>
                <span className="font-serif text-lg tracking-[0.15em] uppercase text-white">PRIME<span className="text-gold-accent">NEST</span></span>
              </div>
              <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                Securing trophy assets and multi-million dollar estates for the global elite. Built on discretion, compliance, and absolute architectural excellence.
              </p>
              <div className="pt-3 font-sans text-[0.62rem] text-gray-500 font-semibold uppercase tracking-[0.2em]">
                &copy; 2026 PRIMENEST REALTY &bull; LLC.
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h5 className="font-serif text-sm font-semibold tracking-wider text-white">Properties</h5>
              <div className="mt-4 flex flex-col space-y-2 text-xs text-gray-400 font-medium">
                <a href="#properties" className="hover:text-gold-accent transition-colors">Luxury Signature Villas</a>
                <a href="#properties" className="hover:text-gold-accent transition-colors">Aurelia Penthouses</a>
                <a href="#properties" className="hover:text-gold-accent transition-colors">Chiyoda Corporate Anchors</a>
                <a href="#properties" className="hover:text-gold-accent transition-colors">Development Plot Sites</a>
                <a href="#properties" className="hover:text-gold-accent transition-colors">Tuscan Stone Farmhouses</a>
              </div>
            </div>

            {/* Column 3: Services / Terms */}
            <div>
              <h5 className="font-serif text-sm font-semibold tracking-wider text-white">Services & Policy</h5>
              <div className="mt-4 flex flex-col space-y-2 text-xs text-gray-400 font-medium">
                <a href="#about" className="hover:text-gold-accent transition-colors">Asset Protection Trust</a>
                <a href="#about" className="hover:text-gold-accent transition-colors">Private Chauffeur Escort</a>
                <a href="#about" className="hover:text-gold-accent transition-colors">Drone Architectural Audit</a>
                <a href="#contact" className="hover:text-gold-accent transition-colors">NDA Privacy Agreements</a>
                <a href="#contact" className="hover:text-gold-accent transition-colors">Compliant Escrow Routing</a>
              </div>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h5 className="font-serif text-sm font-semibold tracking-wider text-white">The Weekly Briefing</h5>
              <p className="mt-3 font-sans text-xs text-gray-400 leading-normal font-light">
                Subscribe to our confidential off-market list to acquire off-market previews and updates.
              </p>
              {newsletterSuccess ? (
                <div className="mt-4 text-xs font-semibold text-gold-accent">
                  Confidential briefing scheduled.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} id="newsletter-form" className="mt-4 flex rounded-full overflow-hidden border border-white/10 bg-white/5">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    placeholder="Briefing Email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-transparent px-4 py-2 text-xs font-medium text-white outline-none"
                  />
                  <button
                    id="newsletter-submit-btn"
                    type="submit"
                    className="bg-gold-accent hover:bg-white text-luxury-navy hover:text-luxury-navy px-4.5 text-xs font-bold uppercase transition-colors cursor-pointer"
                  >
                    Brief
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-[0.62rem] font-semibold uppercase tracking-wider">
            <div className="flex space-x-6">
              <a href="#contact" className="hover:text-gold-accent transition-colors">Privacy Policy</a>
              <a href="#contact" className="hover:text-gold-accent transition-colors">Terms of Use</a>
              <a href="#contact" className="hover:text-gold-accent transition-colors">Licensing Coordinates</a>
            </div>
            <div>
              Designed for private portfolio display only.
            </div>
          </div>

        </div>
      </footer>

      {/* 16. STICKY / FLOATING CHANNELS & CONCIERGE NODES */}

      {/* Floating back-to-top arrow */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            id="floating-back-to-top-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-luxury-navy text-white shadow-lg border border-gold-accent/40 transition-all hover:scale-110 hover:bg-gold-accent hover:text-luxury-navy cursor-pointer"
            title="Scroll To Top"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sticky floating WhatsApp concierge chat button */}
      <div className="fixed bottom-6 left-6 z-40" id="whatsapp-concierge-floating-container">
        <button
          id="whatsapp-concierge-toggle"
          onClick={() => setWhatsappOpen(!whatsappOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.35)] transition-transform hover:scale-110 cursor-pointer relative"
          title="Speak with Direct Concierge"
        >
          <MessageSquare className="h-5.5 w-5.5" />
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[0.55rem] font-bold text-white animate-pulse">1</span>
        </button>

        {/* WhatsApp Chat Box popup */}
        <AnimatePresence>
          {whatsappOpen && (
            <motion.div
              id="whatsapp-message-box"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute bottom-14 left-0 w-80 rounded-2xl bg-white p-5 shadow-2xl border border-gray-100"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="relative h-8 w-8 rounded-full overflow-hidden border border-gold-accent">
                    <img
                      src={AGENTS[1].image}
                      alt="Victoria Vance"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-green-500 border border-white" />
                  </div>
                  <div>
                    <h6 className="font-serif text-xs font-bold text-luxury-navy">Victoria Vance</h6>
                    <span className="text-[0.6rem] text-gray-400 block">Direct Concierge Dispatch</span>
                  </div>
                </div>
                <button
                  id="close-whatsapp-box-btn"
                  onClick={() => setWhatsappOpen(false)}
                  className="text-gray-400 hover:text-luxury-navy cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {whatsappSent ? (
                <div className="text-center py-4 text-xs text-gray-500 font-medium">
                  <Check className="h-8 w-8 text-[#25D366] mx-auto mb-2" />
                  Direct route active. Connecting...
                </div>
              ) : (
                <form onSubmit={handleWhatsappSubmit} id="whatsapp-quick-form" className="space-y-3">
                  <p className="font-sans text-[0.65rem] text-gray-500 leading-normal font-light">
                    "Greetings. Send an instant encrypted packet. I can clear heli-deck routes and off-market profiles in real-time."
                  </p>
                  <input
                    id="whatsapp-message-input"
                    type="text"
                    required
                    placeholder="Type encrypted brief..."
                    value={whatsappMessage}
                    onChange={(e) => setWhatsappMessage(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent"
                  />
                  <button
                    id="whatsapp-send-submit"
                    type="submit"
                    className="w-full rounded-full bg-[#25D366] hover:bg-luxury-navy hover:text-white py-2 font-sans text-xs font-bold tracking-widest uppercase text-white transition-all cursor-pointer text-center"
                  >
                    Send Instant Package
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 17. OVERLAY MODALS GRID */}

      {/* Property Details Modal */}
      {selectedProperty && (
        <PropertyDetailsModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onOpenBooking={() => setBookingModalOpen(true)}
        />
      )}

      {/* Booking Site Tour Modal */}
      <TourModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

      {/* Blog Publication Reader */}
      {selectedBlog && (
        <BlogReaderModal
          blog={selectedBlog}
          onClose={() => setSelectedBlog(null)}
        />
      )}

      {/* Properties Compare drawer */}
      <CompareDrawer
        comparedProperties={comparedProperties}
        onRemove={(p) => setComparedProperties(comparedProperties.filter((item) => item.id !== p.id))}
        onClear={() => setComparedProperties([])}
      />

    </div>
  );
}
