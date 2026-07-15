import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BedDouble, Bath, Maximize2, MapPin, Calculator, Send, CheckCircle2, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Property, Agent } from '../types';
import { AGENTS } from '../data';

interface PropertyDetailsModalProps {
  property: Property | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

export default function PropertyDetailsModal({ property, onClose, onOpenBooking }: PropertyDetailsModalProps) {
  if (!property) return null;

  // Selected agent for property (Assigning Belmont to High-end Villas, Victoria to penthouses/apartments, Alistair to plots/commercial/farmhouse)
  const getAssignedAgent = (): Agent => {
    if (property.category === 'Luxury Villa') return AGENTS[0];
    if (property.category === 'Penthouse' || property.category === 'Apartment') return AGENTS[1];
    return AGENTS[2];
  };

  const agent = getAssignedAgent();

  // Active Image State
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Mortgage Calculator States
  const [purchasePrice, setPurchasePrice] = useState(property.numericPrice);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(5.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  // Inquiry Form States
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(`I would like to schedule a private tour of ${property.name} in ${property.location}. Please arrange exclusive transport.`);

  // Calculate Mortgage
  useEffect(() => {
    const downPaymentAmount = purchasePrice * (downPaymentPct / 100);
    const loanAmount = purchasePrice - downPaymentAmount;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;

    let payment = 0;
    if (monthlyRate === 0) {
      payment = loanAmount / totalPayments;
    } else {
      payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    }
    setMonthlyPayment(isNaN(payment) ? 0 : Math.round(payment));
  }, [purchasePrice, downPaymentPct, interestRate, loanTerm]);

  // Handle inquiry submit
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setPhone('');
    }, 2000);
  };

  // Image navigation
  const nextImage = () => {
    if (property.images && property.images.length > 0) {
      setActiveImgIndex((prev) => (prev + 1) % property.images.length);
    }
  };

  const prevImage = () => {
    if (property.images && property.images.length > 0) {
      setActiveImgIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" id={`property-details-overlay-${property.id}`}>
        {/* Dark backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal-dark/70 backdrop-blur-md"
        />

        {/* Modal Box */}
        <div className="flex min-h-screen items-center justify-center p-4 md:p-6 lg:p-10">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="relative z-10 w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-[0_30px_100px_rgba(0,0,0,0.15)] border border-gray-100"
          >
            {/* Close Button */}
            <button
              id="close-details-modal-btn"
              onClick={onClose}
              className="absolute top-6 right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-luxury-navy shadow-md transition-all hover:scale-110 hover:bg-gold-accent hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Split Screen Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2">
              
              {/* Left Column: Image Slider & Basic Information */}
              <div className="bg-gray-50 border-r border-gray-100">
                {/* Image Slider */}
                <div className="relative aspect-16/10 overflow-hidden bg-charcoal-dark md:aspect-16/9 lg:aspect-16/10">
                  <img
                    src={property.images && property.images.length > 0 ? property.images[activeImgIndex] : property.image}
                    alt={property.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-all duration-500"
                  />

                  {property.images && property.images.length > 1 && (
                    <>
                      {/* Navigation Arrows */}
                      <button
                        id="details-prev-image-btn"
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-luxury-navy shadow-md hover:bg-white transition-all cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        id="details-next-image-btn"
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-luxury-navy shadow-md hover:bg-white transition-all cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>

                      {/* Bullet Dots */}
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                        {property.images.map((_, i) => (
                          <button
                            key={i}
                            id={`details-image-dot-${i}`}
                            onClick={() => setActiveImgIndex(i)}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              i === activeImgIndex ? 'w-5 bg-gold-accent' : 'w-1.5 bg-white/60'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Properties Base Details */}
                <div className="p-8">
                  <div className="flex items-center space-x-2 text-gold-accent font-sans text-xs font-bold tracking-widest uppercase">
                    <MapPin className="h-4 w-4" />
                    <span>{property.location}</span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-luxury-navy">
                    {property.name}
                  </h2>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-luxury-navy/10 px-4 py-1.5 font-sans text-xs font-semibold uppercase text-luxury-navy">
                      {property.category}
                    </span>
                    <span className="rounded-full bg-gold-accent/10 px-4 py-1.5 font-sans text-xs font-semibold uppercase text-gold-accent">
                      {property.tag}
                    </span>
                  </div>

                  {/* Description Box */}
                  <div className="mt-6">
                    <h4 className="font-serif text-lg font-medium text-luxury-navy border-b border-gray-100 pb-2">The Residence</h4>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-gray-600">
                      {property.description}
                    </p>
                  </div>

                  {/* Highlights checklist */}
                  <div className="mt-6">
                    <h4 className="font-serif text-lg font-medium text-luxury-navy border-b border-gray-100 pb-2">Bespoke Features</h4>
                    <div className="mt-3.5 grid grid-cols-2 gap-3">
                      {property.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2.5 text-gray-700">
                          <CheckCircle2 className="h-4.5 w-4.5 text-gold-accent shrink-0" />
                          <span className="font-sans text-xs font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Mortgage Calculator & Direct Contact */}
              <div className="p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
                <div>
                  {/* Property specs bar */}
                  <div className="grid grid-cols-3 gap-4 rounded-2xl bg-gray-50 border border-gray-100/60 p-4.5 text-center mb-8">
                    <div>
                      <span className="block font-sans text-[0.6rem] font-bold tracking-widest text-gray-400 uppercase">Bedrooms</span>
                      <div className="mt-1 flex items-center justify-center space-x-1.5">
                        <BedDouble className="h-4.5 w-4.5 text-luxury-navy" />
                        <span className="font-sans text-sm font-semibold text-luxury-navy">{property.bedrooms || '—'}</span>
                      </div>
                    </div>
                    <div className="border-x border-gray-200">
                      <span className="block font-sans text-[0.6rem] font-bold tracking-widest text-gray-400 uppercase">Bathrooms</span>
                      <div className="mt-1 flex items-center justify-center space-x-1.5">
                        <Bath className="h-4.5 w-4.5 text-luxury-navy" />
                        <span className="font-sans text-sm font-semibold text-luxury-navy">{property.bathrooms || '—'}</span>
                      </div>
                    </div>
                    <div>
                      <span className="block font-sans text-[0.6rem] font-bold tracking-widest text-gray-400 uppercase">Dimensions</span>
                      <div className="mt-1 flex items-center justify-center space-x-1.5">
                        <Maximize2 className="h-4 w-4 text-luxury-navy" />
                        <span className="font-sans text-sm font-semibold text-luxury-navy truncate">{property.area}</span>
                      </div>
                    </div>
                  </div>

                  {/* INTERACTIVE MORTGAGE CALCULATOR */}
                  <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm mb-8">
                    <div className="flex items-center space-x-2 border-b border-gray-50 pb-3 mb-4 text-luxury-navy">
                      <Calculator className="h-5 w-5 text-gold-accent" />
                      <h4 className="font-serif text-lg font-medium">Interactive Down Payment Calculator</h4>
                    </div>

                    <div className="space-y-4">
                      {/* Price input */}
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
                          <label>Purchase Price</label>
                          <span className="font-semibold text-luxury-navy">${purchasePrice.toLocaleString()}</span>
                        </div>
                        <input
                          id="calculator-purchase-price-range"
                          type="range"
                          min={Math.round(property.numericPrice * 0.7)}
                          max={Math.round(property.numericPrice * 1.5)}
                          step={50000}
                          value={purchasePrice}
                          onChange={(e) => setPurchasePrice(Number(e.target.value))}
                          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-gold-accent"
                        />
                      </div>

                      {/* Down Payment slider */}
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
                          <label>Down Payment (%)</label>
                          <span className="font-semibold text-luxury-navy">
                            {downPaymentPct}% (${Math.round(purchasePrice * (downPaymentPct / 100)).toLocaleString()})
                          </span>
                        </div>
                        <input
                          id="calculator-down-payment-range"
                          type="range"
                          min={10}
                          max={60}
                          step={5}
                          value={downPaymentPct}
                          onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-gold-accent"
                        />
                      </div>

                      {/* Interest Rate */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
                            <label>Interest Rate</label>
                            <span className="font-semibold text-luxury-navy">{interestRate}%</span>
                          </div>
                          <input
                            id="calculator-interest-rate-range"
                            type="range"
                            min={2}
                            max={10}
                            step={0.1}
                            value={interestRate}
                            onChange={(e) => setInterestRate(Number(e.target.value))}
                            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-gold-accent"
                          />
                        </div>

                        {/* Loan Term */}
                        <div>
                          <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
                            <label>Loan Term</label>
                            <span className="font-semibold text-luxury-navy">{loanTerm} Years</span>
                          </div>
                          <input
                            id="calculator-loan-term-range"
                            type="range"
                            min={10}
                            max={30}
                            step={5}
                            value={loanTerm}
                            onChange={(e) => setLoanTerm(Number(e.target.value))}
                            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-gold-accent"
                          />
                        </div>
                      </div>

                      {/* Output Monthly downpayment */}
                      <div className="mt-5 rounded-xl bg-luxury-navy p-4 text-center">
                        <span className="font-sans text-[0.6rem] font-bold tracking-widest text-gray-400 uppercase">Estimated Monthly Payment</span>
                        <div className="font-serif text-3xl font-semibold text-gold-accent mt-0.5">${monthlyPayment.toLocaleString()}</div>
                        <span className="text-[0.65rem] text-white/50 block mt-1">Principal & Interest, excluding taxes & insurance</span>
                      </div>
                    </div>
                  </div>

                  {/* DIRECT CONTACT FORM PRE-ASSIGNED TO PERSONAL ADVISOR */}
                  <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6">
                    <div className="flex items-center space-x-3 mb-5 pb-3 border-b border-gray-100">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full border border-gold-accent">
                        <img
                          src={agent.image}
                          alt={agent.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="block font-sans text-[0.55rem] font-bold tracking-widest text-gold-accent uppercase">Assigned Executive Advisor</span>
                        <h5 className="font-serif text-base font-semibold text-luxury-navy">{agent.name}</h5>
                        <span className="text-[0.65rem] text-gray-400">{agent.role}</span>
                      </div>
                    </div>

                    {formSubmitted ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-6 text-center"
                      >
                        <CheckCircle2 className="h-12 w-12 text-gold-accent mb-3" />
                        <h6 className="font-serif text-lg font-semibold text-luxury-navy">Inquiry Lodged</h6>
                        <p className="mt-1.5 font-sans text-xs leading-relaxed text-gray-500 max-w-xs">
                          Your bespoke inquiry has been registered securely. Advisor {agent.name.split(' ')[0]} will initiate contact within 2 business hours.
                        </p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleInquirySubmit} id="advisor-inquiry-form" className="space-y-3.5">
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            id="advisor-inquiry-name"
                            type="text"
                            placeholder="Full Name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                          />
                          <input
                            id="advisor-inquiry-email"
                            type="email"
                            placeholder="Email Address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                          />
                        </div>
                        <input
                          id="advisor-inquiry-phone"
                          type="tel"
                          placeholder="Phone Number (e.g. +1 555-0199)"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                        />
                        <textarea
                          id="advisor-inquiry-message"
                          rows={2}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent resize-none"
                        />
                        <button
                          id="advisor-inquiry-submit"
                          type="submit"
                          className="w-full flex items-center justify-center space-x-2 rounded-lg bg-luxury-navy py-2.5 font-sans text-xs font-semibold tracking-widest uppercase text-white hover:bg-gold-accent hover:text-luxury-navy transition-all duration-300 cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>Request Private Briefing</span>
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Booking Call To Action Button */}
                <div className="mt-8 border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="block text-[0.6rem] font-bold tracking-widest text-gray-400 uppercase">Inquire Offline</span>
                    <span className="font-serif text-lg font-medium text-luxury-navy">{agent.phone}</span>
                  </div>
                  <button
                    id="book-site-tour-btn"
                    onClick={() => {
                      onClose();
                      onOpenBooking();
                    }}
                    className="rounded-full bg-gold-accent hover:bg-luxury-navy hover:text-white px-8 py-3.5 font-sans text-xs font-bold tracking-widest uppercase text-luxury-navy transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.2)] cursor-pointer"
                  >
                    Book Private Site Tour
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
