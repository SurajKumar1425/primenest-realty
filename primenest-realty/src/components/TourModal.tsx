import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Play, Video, Compass, Send, CheckCircle2, ChevronRight, User } from 'lucide-react';
import { AGENTS } from '../data';

// Import generated images to simulate luxury VR spaces
import villaHero from '../assets/images/luxury_villa_hero_1784117944508.jpg';
import penthouseView from '../assets/images/luxury_penthouse_view_1784117959760.jpg';
import officeLobby from '../assets/images/luxury_office_lobby_1784117974111.jpg';

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VR_ROOMS = [
  {
    name: 'Sunset Infinity Pool & Deck',
    image: villaHero,
    description: 'Breathtaking 270-degree horizons of the ocean at sunset. Interactive sensor nodes control water temperature and fireplace ignition.',
    viewCoords: 'Coordinates: 43.7384° N, 7.4246° E'
  },
  {
    name: 'Aurelia Grand Salon Salon',
    image: penthouseView,
    description: 'Double-height ceilings with custom Italian Arabescato marble walls and floor-to-ceiling city horizons.',
    viewCoords: 'Coordinates: 40.7644° N, 73.9712° W'
  },
  {
    name: 'PrimeNest Private Banking Lobby',
    image: officeLobby,
    description: 'The secure administrative office for high-capital portfolio closings. Complete with security checkpoints and luxury lounge vaults.',
    viewCoords: 'Coordinates: Secure Hub'
  }
];

export default function TourModal({ isOpen, onClose }: TourModalProps) {
  const [activeTab, setActiveTab] = useState<'vr' | 'schedule'>('vr');

  // Schedule states
  const [visitType, setVisitType] = useState('In-Person Escorted Tour');
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0].id);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  // VR Walkthrough states
  const [activeVrRoomIdx, setActiveVrRoomIdx] = useState(0);

  const handleBookVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) return;
    setIsBooked(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setPhone('');
      setDate('');
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" id="tour-modal-overlay">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal-dark/75 backdrop-blur-md"
        />

        {/* Modal Window */}
        <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 50 }}
            transition={{ type: 'spring', damping: 25 }}
            className="relative z-10 w-full max-w-5xl rounded-3xl bg-white shadow-2xl border border-gray-100 overflow-hidden"
          >
            {/* Header / Tabs */}
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-100 bg-gray-50/50 px-8 py-5">
              <div>
                <span className="font-sans text-[0.6rem] font-bold tracking-widest text-gold-accent uppercase">VIP Experience Center</span>
                <h4 className="font-serif text-2xl font-semibold text-luxury-navy">Virtual Drone VR & Private Tours</h4>
              </div>

              {/* Toggle Tab */}
              <div className="mt-4 md:mt-0 flex rounded-full bg-gray-200/60 p-1">
                <button
                  id="tab-vr-tour"
                  onClick={() => setActiveTab('vr')}
                  className={`rounded-full px-5 py-2 font-sans text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'vr'
                      ? 'bg-luxury-navy text-white shadow-md'
                      : 'text-gray-500 hover:text-luxury-navy'
                  }`}
                >
                  <Compass className="inline-block h-3.5 w-3.5 mr-1.5" />
                  <span>3D VR Walkthrough</span>
                </button>
                <button
                  id="tab-schedule-visit"
                  onClick={() => setActiveTab('schedule')}
                  className={`rounded-full px-5 py-2 font-sans text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'schedule'
                      ? 'bg-luxury-navy text-white shadow-md'
                      : 'text-gray-500 hover:text-luxury-navy'
                  }`}
                >
                  <Calendar className="inline-block h-3.5 w-3.5 mr-1.5" />
                  <span>Book Visit Escort</span>
                </button>
              </div>

              {/* Close Button */}
              <button
                id="close-tour-modal-btn"
                onClick={onClose}
                className="absolute top-5 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-luxury-navy shadow-sm border border-gray-100 hover:bg-gold-accent hover:text-white transition-all cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
              
              {activeTab === 'vr' ? (
                /* VR WALKTHROUGH PANELS */
                <>
                  {/* Left Side: Walkthrough Screen Simulator */}
                  <div className="lg:col-span-8 bg-charcoal-dark relative aspect-video flex items-center justify-center overflow-hidden">
                    <img
                      src={VR_ROOMS[activeVrRoomIdx].image}
                      alt={VR_ROOMS[activeVrRoomIdx].name}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover brightness-75 transition-all duration-700 hover:scale-105"
                    />

                    {/* Simulation overlays */}
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/40 pointer-events-none" />

                    <div className="absolute top-4 left-4 rounded-full bg-black/60 backdrop-blur-md px-3.5 py-1.5 font-mono text-[0.65rem] text-gold-accent border border-gold-accent/20">
                      {VR_ROOMS[activeVrRoomIdx].viewCoords}
                    </div>

                    <div className="absolute top-4 right-4 rounded-full bg-gold-accent/20 backdrop-blur-md px-3.5 py-1.5 font-sans text-[0.65rem] font-bold tracking-widest text-gold-accent border border-gold-accent/40 animate-pulse flex items-center space-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-accent" />
                      <span>SIMULATED VR ACTIVE</span>
                    </div>

                    {/* Interactive hotspot mock triggers */}
                    <motion.button
                      id="vr-hotspot-living-room"
                      whileHover={{ scale: 1.15 }}
                      animate={{ y: [0, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      className="absolute top-1/3 left-1/3 flex h-8 w-8 items-center justify-center rounded-full bg-gold-accent text-luxury-navy shadow-lg font-bold border-2 border-white cursor-pointer"
                      onClick={() => alert(`Hotspot activated: Room sensor node configured. High-fidelity immersive audio is live for this sector.`)}
                    >
                      <Compass className="h-4 w-4" />
                    </motion.button>

                    <motion.button
                      id="vr-hotspot-pool-deck"
                      whileHover={{ scale: 1.15 }}
                      animate={{ y: [0, 8, 0] }}
                      transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                      className="absolute bottom-1/3 right-1/4 flex h-8 w-8 items-center justify-center rounded-full bg-white text-luxury-navy shadow-lg font-bold border-2 border-gold-accent cursor-pointer"
                      onClick={() => alert(`Hotspot activated: Lighting profiles calibrated. Sunset mode loaded successfully.`)}
                    >
                      <Video className="h-4 w-4 text-gold-accent" />
                    </motion.button>

                    {/* Navigation Drawer below screen */}
                    <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/5 flex items-center justify-between">
                      <div>
                        <h5 className="font-serif text-sm font-semibold text-white">{VR_ROOMS[activeVrRoomIdx].name}</h5>
                        <p className="font-sans text-xs text-gray-300 mt-1 max-w-sm sm:max-w-md md:max-w-lg leading-tight">
                          {VR_ROOMS[activeVrRoomIdx].description}
                        </p>
                      </div>

                      {/* Hotspot triggers inside footer */}
                      <button
                        id="next-vr-room"
                        onClick={() => setActiveVrRoomIdx((prev) => (prev + 1) % VR_ROOMS.length)}
                        className="rounded-full bg-gold-accent p-2.5 text-luxury-navy hover:bg-white transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>

                  {/* Right Side: Showcase List & Call To Actions */}
                  <div className="lg:col-span-4 p-8 flex flex-col justify-between bg-gray-50/50">
                    <div>
                      <h5 className="font-serif text-base font-semibold text-luxury-navy border-b border-gray-100 pb-3 mb-4">Choose Walkthrough Room</h5>
                      <div className="space-y-3">
                        {VR_ROOMS.map((room, idx) => (
                          <button
                            key={room.name}
                            id={`vr-room-select-${idx}`}
                            onClick={() => setActiveVrRoomIdx(idx)}
                            className={`w-full flex items-center space-x-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                              idx === activeVrRoomIdx
                                ? 'border-gold-accent bg-white shadow-md'
                                : 'border-gray-100 hover:border-gray-200 hover:bg-white'
                            }`}
                          >
                            <img
                              src={room.image}
                              alt={room.name}
                              referrerPolicy="no-referrer"
                              className="h-11 w-11 rounded-lg object-cover"
                            />
                            <div>
                              <h6 className={`font-serif text-xs font-semibold ${idx === activeVrRoomIdx ? 'text-gold-accent' : 'text-luxury-navy'}`}>{room.name}</h6>
                              <span className="text-[0.6rem] text-gray-400 block mt-0.5">Enter Walkthrough Suite</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-gray-100 pt-6">
                      <p className="font-sans text-xs text-gray-500 leading-relaxed">
                        Simulated Virtual Reality is rendered using our custom spatial graphics stack. To arrange a live drone-escorted VR consultation, trigger the visit booking.
                      </p>
                      <button
                        id="vr-switch-to-schedule-btn"
                        onClick={() => setActiveTab('schedule')}
                        className="w-full mt-4 flex items-center justify-center space-x-2 rounded-full bg-luxury-navy py-3 font-sans text-xs font-bold tracking-widest uppercase text-white hover:bg-gold-accent hover:text-luxury-navy transition-all duration-300 cursor-pointer"
                      >
                        <Calendar className="h-4 w-4" />
                        <span>Schedule Chauffeur Escort</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* PHYSICAL SCHEDULER FORM */
                <>
                  {/* Left Side: Scheduling Form */}
                  <div className="lg:col-span-8 p-8 border-r border-gray-100">
                    <h5 className="font-serif text-lg font-semibold text-luxury-navy border-b border-gray-100 pb-3 mb-6">Escort Logistics Configuration</h5>

                    {isBooked ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-16 text-center"
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-accent/10 border border-gold-accent mb-4">
                          <CheckCircle2 className="h-8 w-8 text-gold-accent" />
                        </div>
                        <h4 className="font-serif text-xl font-semibold text-luxury-navy">Bespoke Logistics Confirmed</h4>
                        <p className="mt-2.5 font-sans text-sm text-gray-500 leading-relaxed max-w-sm">
                          Your private tour reservation on <strong>{date}</strong> has been logged securely. An executive travel planner will reach out via email/phone shortly to coordinate security clearances and transportation.
                        </p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleBookVisitSubmit} id="site-tour-booking-form" className="space-y-4">
                        {/* Visit Type */}
                        <div>
                          <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Transportation & Visit Tier</label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {['In-Person Chauffeur Escort', 'Private Helicopter Visit', 'Virtual Drone Escort'].map((tier) => (
                              <button
                                key={tier}
                                id={`visit-tier-select-${tier.replace(/\s+/g, '-').toLowerCase()}`}
                                type="button"
                                onClick={() => setVisitType(tier)}
                                className={`rounded-xl border p-3 font-sans text-xs font-semibold text-center transition-all cursor-pointer ${
                                  visitType === tier
                                    ? 'border-gold-accent bg-gold-accent/10 text-gold-accent'
                                    : 'border-gray-100 hover:border-gray-200'
                                }`}
                              >
                                {tier}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Schedule detail fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Preferred Date</label>
                            <input
                              id="visit-preferred-date"
                              type="date"
                              required
                              value={date}
                              onChange={(e) => setDate(e.target.value)}
                              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                            />
                          </div>

                          <div>
                            <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Preferred Senior Advisor</label>
                            <select
                              id="visit-assigned-advisor"
                              value={selectedAgent}
                              onChange={(e) => setSelectedAgent(e.target.value)}
                              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                            >
                              {AGENTS.map((agent) => (
                                <option key={agent.id} value={agent.id}>
                                  {agent.name} ({agent.specialization.split(' ')[0]})
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Full Name</label>
                            <input
                              id="visit-client-name"
                              type="text"
                              required
                              placeholder="e.g. Richard Mountbatten"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                            />
                          </div>
                          <div>
                            <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Email Address</label>
                            <input
                              id="visit-client-email"
                              type="email"
                              required
                              placeholder="e.g. richard@mountbatten.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                            />
                          </div>
                          <div>
                            <label className="block font-sans text-[0.65rem] font-bold tracking-widest text-gray-400 uppercase mb-1.5">Phone Number</label>
                            <input
                              id="visit-client-phone"
                              type="tel"
                              required
                              placeholder="e.g. +1 555-0199"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-medium text-luxury-navy outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent"
                            />
                          </div>
                        </div>

                        {/* Submit */}
                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                          <p className="font-sans text-[0.65rem] text-gray-400 max-w-sm">
                            By requesting high-tier logistics scheduling, you authorize PrimeNest Realty to review public credit metrics and initiate security profile checkouts.
                          </p>
                          <button
                            id="visit-schedule-submit-btn"
                            type="submit"
                            className="rounded-full bg-gold-accent hover:bg-luxury-navy hover:text-white px-8 py-3.5 font-sans text-xs font-bold tracking-widest uppercase text-luxury-navy transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.2)] cursor-pointer shrink-0"
                          >
                            <span>Book Escort Logistics</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Right Side: Quick facts */}
                  <div className="lg:col-span-4 p-8 bg-gray-50/50 flex flex-col justify-between">
                    <div>
                      <h5 className="font-serif text-base font-semibold text-luxury-navy border-b border-gray-100 pb-3 mb-4">Elite Escort Service</h5>
                      <p className="font-sans text-xs text-gray-500 leading-relaxed">
                        For our signature properties, we arrange complete bespoke transport:
                      </p>
                      
                      <div className="mt-5 space-y-4">
                        <div className="flex items-start space-x-3">
                          <CheckCircle2 className="h-4.5 w-4.5 text-gold-accent shrink-0 mt-0.5" />
                          <div>
                            <h6 className="font-serif text-xs font-semibold text-luxury-navy">Private Chauffeur Escort</h6>
                            <p className="font-sans text-[0.65rem] text-gray-400 mt-0.5">Complimentary door-to-door armored transport via luxury Mercedes Maybach class fleet.</p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3">
                          <CheckCircle2 className="h-4.5 w-4.5 text-gold-accent shrink-0 mt-0.5" />
                          <div>
                            <h6 className="font-serif text-xs font-semibold text-luxury-navy">Helicopter Fly-Ins</h6>
                            <p className="font-sans text-[0.65rem] text-gray-400 mt-0.5">Direct helicopter transfer to select coastal and mountain estates fitted with approved heli-decks.</p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3">
                          <CheckCircle2 className="h-4.5 w-4.5 text-gold-accent shrink-0 mt-0.5" />
                          <div>
                            <h6 className="font-serif text-xs font-semibold text-luxury-navy">Absolute Anonymity</h6>
                            <p className="font-sans text-[0.65rem] text-gray-400 mt-0.5">All private tours are managed under strict NDA agreements, excluding municipal registration logs.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6 mt-6">
                      <span className="block text-[0.55rem] font-bold tracking-widest text-gray-400 uppercase">Emergency Support Line</span>
                      <h6 className="font-serif text-base font-medium text-luxury-navy mt-0.5">+1 (555) PRIVACY</h6>
                    </div>
                  </div>
                </>
              )}

            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
