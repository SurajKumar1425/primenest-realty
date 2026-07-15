import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shuffle, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { Property } from '../types';

interface CompareDrawerProps {
  comparedProperties: Property[];
  onRemove: (property: Property) => void;
  onClear: () => void;
}

export default function CompareDrawer({ comparedProperties, onRemove, onClear }: CompareDrawerProps) {
  const [showFullCompare, setShowFullCompare] = useState(false);

  if (comparedProperties.length === 0) return null;

  // Union of all features for the table
  const allFeatures = Array.from(
    new Set(comparedProperties.flatMap((p) => p.features))
  );

  return (
    <>
      {/* Sticky Bottom Mini Drawer */}
      <div className="fixed bottom-6 left-0 right-0 z-40 mx-auto px-4 w-full max-w-4xl" id="compare-drawer-sticky-container">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="flex flex-col md:flex-row items-center justify-between rounded-2xl border border-gold-accent/20 bg-charcoal-dark/95 backdrop-blur-md p-4.5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] text-white gap-4"
        >
          {/* Comparison Info */}
          <div className="flex items-center space-x-3 shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-accent/10 border border-gold-accent/30 text-gold-accent">
              <Shuffle className="h-5 w-5" />
            </div>
            <div>
              <h5 className="font-serif text-sm font-semibold tracking-wide">Property Comparison</h5>
              <p className="font-sans text-xs text-gray-400">{comparedProperties.length} of 3 properties selected</p>
            </div>
          </div>

          {/* Compared items list */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <AnimatePresence>
              {comparedProperties.map((property) => (
                <motion.div
                  key={property.id}
                  id={`compare-item-tag-${property.id}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="flex items-center space-x-2 rounded-full bg-white/10 px-3.5 py-1.5 border border-white/5"
                >
                  <img
                    src={property.image}
                    alt={property.name}
                    referrerPolicy="no-referrer"
                    className="h-6 w-6 rounded-full object-cover border border-gold-accent/30"
                  />
                  <span className="font-sans text-xs font-semibold text-white/90 truncate max-w-[110px]">{property.name}</span>
                  <button
                    id={`remove-compare-${property.id}`}
                    onClick={() => onRemove(property)}
                    className="text-gray-400 hover:text-gold-accent transition-colors cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 shrink-0 w-full md:w-auto justify-end">
            <button
              id="clear-all-compare-btn"
              onClick={onClear}
              className="font-sans text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              Clear All
            </button>
            <button
              id="trigger-compare-modal-btn"
              onClick={() => setShowFullCompare(true)}
              disabled={comparedProperties.length < 2}
              className="flex items-center space-x-1.5 rounded-full bg-gold-accent hover:bg-white text-luxury-navy px-5 py-2.5 font-sans text-xs font-bold tracking-widest uppercase transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Compare Spec List</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* FULL DETAILED COMPARISON LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {showFullCompare && (
          <div className="fixed inset-0 z-50 overflow-y-auto" id="compare-modal-overlay">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFullCompare(false)}
              className="fixed inset-0 bg-charcoal-dark/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 50 }}
                className="relative z-10 w-full max-w-5xl rounded-3xl bg-white p-8 shadow-2xl border border-gray-100"
              >
                {/* Header block */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-5 mb-6">
                  <div>
                    <span className="font-sans text-[0.6rem] font-bold tracking-widest text-gold-accent uppercase">Executive Spec Deck</span>
                    <h4 className="font-serif text-2xl font-semibold text-luxury-navy">Side-by-Side Asset Analysis</h4>
                  </div>
                  <button
                    id="close-compare-modal-btn"
                    onClick={() => setShowFullCompare(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-luxury-navy shadow-inner transition-transform hover:scale-110 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Comparison Specs Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse" id="compare-table">
                    <thead>
                      <tr>
                        <th className="py-4 px-3 font-sans text-xs font-bold text-gray-400 uppercase tracking-wider w-[25%]">Attributes</th>
                        {comparedProperties.map((p) => (
                          <th key={p.id} className="py-4 px-4 w-[25%] min-w-[200px]">
                            <div className="flex flex-col">
                              <img
                                src={p.image}
                                alt={p.name}
                                referrerPolicy="no-referrer"
                                className="h-24 w-full object-cover rounded-xl border border-gray-100 mb-2.5 shadow-sm"
                              />
                              <span className="font-serif text-base font-semibold text-luxury-navy leading-tight truncate">{p.name}</span>
                              <span className="font-sans text-xs text-gold-accent font-semibold mt-0.5">{p.price}</span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                      {/* Category */}
                      <tr>
                        <td className="py-4 px-3 font-sans text-xs font-bold tracking-wider text-gray-500 uppercase">Category</td>
                        {comparedProperties.map((p) => (
                          <td key={p.id} className="py-4 px-4 font-sans font-semibold text-luxury-navy">{p.category}</td>
                        ))}
                      </tr>
                      {/* Location */}
                      <tr>
                        <td className="py-4 px-3 font-sans text-xs font-bold tracking-wider text-gray-500 uppercase">Location</td>
                        {comparedProperties.map((p) => (
                          <td key={p.id} className="py-4 px-4 font-sans text-gray-600 font-medium text-xs">{p.location}</td>
                        ))}
                      </tr>
                      {/* Area Dimensions */}
                      <tr>
                        <td className="py-4 px-3 font-sans text-xs font-bold tracking-wider text-gray-500 uppercase">Lot Size / Area</td>
                        {comparedProperties.map((p) => (
                          <td key={p.id} className="py-4 px-4 font-sans font-semibold text-luxury-navy">{p.area}</td>
                        ))}
                      </tr>
                      {/* Bedrooms */}
                      <tr>
                        <td className="py-4 px-3 font-sans text-xs font-bold tracking-wider text-gray-500 uppercase">Bedrooms</td>
                        {comparedProperties.map((p) => (
                          <td key={p.id} className="py-4 px-4 font-sans text-gray-700 font-medium">{p.bedrooms || '—'} Bed</td>
                        ))}
                      </tr>
                      {/* Bathrooms */}
                      <tr>
                        <td className="py-4 px-3 font-sans text-xs font-bold tracking-wider text-gray-500 uppercase">Bathrooms</td>
                        {comparedProperties.map((p) => (
                          <td key={p.id} className="py-4 px-4 font-sans text-gray-700 font-medium">{p.bathrooms || '—'} Bath</td>
                        ))}
                      </tr>

                      {/* Bespoke Checklist comparison row */}
                      <tr>
                        <td className="py-4 px-3 font-sans text-xs font-bold tracking-wider text-gray-500 uppercase">Specialized Ample</td>
                        {comparedProperties.map((p) => (
                          <td key={p.id} className="py-4 px-4">
                            <span className="font-sans text-xs font-bold text-gold-accent bg-gold-accent/10 px-2.5 py-1 rounded-full">{p.tag}</span>
                          </td>
                        ))}
                      </tr>

                      {/* Detailed Feature Matrix Row by Row */}
                      {allFeatures.map((feature) => (
                        <tr key={feature}>
                          <td className="py-3 px-3 font-sans text-xs font-semibold text-gray-500">{feature}</td>
                          {comparedProperties.map((p) => {
                            const hasFeature = p.features.includes(feature);
                            return (
                              <td key={p.id} className="py-3 px-4">
                                {hasFeature ? (
                                  <Check className="h-4.5 w-4.5 text-gold-accent" />
                                ) : (
                                  <span className="text-gray-200">—</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Footer close */}
                <div className="mt-8 border-t border-gray-100 pt-6 flex justify-end">
                  <button
                    id="comparison-deck-close-btn"
                    onClick={() => setShowFullCompare(false)}
                    className="rounded-full bg-luxury-navy px-8 py-3 font-sans text-xs font-bold tracking-widest uppercase text-white hover:bg-gold-accent hover:text-luxury-navy transition-all duration-300 cursor-pointer"
                  >
                    Close Comparison Deck
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
