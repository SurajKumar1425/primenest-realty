import React from 'react';
import { motion } from 'motion/react';
import { BedDouble, Bath, Maximize2, MapPin, Eye, Shuffle } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
  onToggleCompare: (property: Property) => void;
  isCompared: boolean;
  canCompare: boolean;
  key?: string | number;
}

export default function PropertyCard({
  property,
  onSelect,
  onToggleCompare,
  isCompared,
  canCompare,
}: PropertyCardProps) {
  return (
    <motion.div
      id={`property-card-${property.id}`}
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all duration-500 hover:shadow-[0_20px_50px_rgba(30,58,138,0.06)] hover:-translate-y-2"
    >
      {/* Property Thumbnail with Hover Zoom */}
      <div className="relative aspect-4/3 overflow-hidden bg-gray-50">
        <img
          src={property.image}
          alt={property.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-95"
        />

        {/* Tag Badge */}
        {property.tag && (
          <span className="absolute top-4 left-4 rounded-full bg-luxury-navy/95 backdrop-blur-sm px-4 py-1.5 font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-gold-accent border border-gold-accent/20">
            {property.tag}
          </span>
        )}

        {/* Category Badge */}
        <span className="absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur-sm px-3.5 py-1.5 font-sans text-[0.65rem] font-bold tracking-widest uppercase text-luxury-navy">
          {property.category}
        </span>

        {/* Hover quick overlay actions */}
        <div className="absolute inset-0 flex items-center justify-center bg-luxury-navy/40 opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
          <button
            id={`card-quick-view-btn-${property.id}`}
            onClick={() => onSelect(property)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-luxury-navy shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-gold-accent hover:text-white cursor-pointer"
            title="View Details"
          >
            <Eye className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Card Content Description */}
      <div className="flex flex-1 flex-col p-6">
        {/* Category & Location */}
        <div className="flex items-center space-x-1 text-gray-400">
          <MapPin className="h-3.5 w-3.5 text-gold-accent shrink-0" />
          <span className="font-sans text-[0.7rem] font-semibold tracking-widest uppercase truncate">{property.location}</span>
        </div>

        {/* Property Name */}
        <h3 className="mt-2.5 font-serif text-xl font-medium tracking-tight text-luxury-navy group-hover:text-gold-accent transition-colors duration-300 truncate">
          {property.name}
        </h3>

        {/* Bed/Bath/Area Metrics */}
        {property.bedrooms > 0 || property.bathrooms > 0 ? (
          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-gray-100 py-3.5 text-gray-500">
            <div className="flex items-center space-x-1.5 justify-center">
              <BedDouble className="h-4.5 w-4.5 text-luxury-navy/60" />
              <span className="font-sans text-xs font-semibold text-gray-700">{property.bedrooms} Bed</span>
            </div>
            <div className="flex items-center space-x-1.5 justify-center border-x border-gray-100">
              <Bath className="h-4.5 w-4.5 text-luxury-navy/60" />
              <span className="font-sans text-xs font-semibold text-gray-700">{property.bathrooms} Bath</span>
            </div>
            <div className="flex items-center space-x-1.5 justify-center">
              <Maximize2 className="h-4 w-4 text-luxury-navy/60" />
              <span className="font-sans text-xs font-semibold text-gray-700 truncate">{property.area}</span>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex items-center space-x-1.5 border-y border-gray-100 py-4.5 text-gray-500 justify-center">
            <Maximize2 className="h-4.5 w-4.5 text-luxury-navy/60" />
            <span className="font-sans text-xs font-semibold text-gray-700">Total Lot Area: {property.area}</span>
          </div>
        )}

        {/* Price & Action Block */}
        <div className="mt-auto pt-5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-sans text-[0.6rem] font-bold tracking-widest uppercase text-gray-400">Guide Price</span>
            <span className="font-serif text-2xl font-semibold tracking-tight text-gold-accent">{property.price}</span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Compare Button */}
            <button
              id={`card-compare-btn-${property.id}`}
              onClick={() => onToggleCompare(property)}
              disabled={!isCompared && !canCompare}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
                isCompared
                  ? 'border-gold-accent bg-gold-accent text-white'
                  : 'border-gray-200 text-gray-400 hover:border-luxury-navy hover:text-luxury-navy disabled:opacity-30 disabled:cursor-not-allowed'
              }`}
              title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
            >
              <Shuffle className="h-4 w-4" />
            </button>

            {/* Main Action Details Button */}
            <button
              id={`card-view-details-btn-${property.id}`}
              onClick={() => onSelect(property)}
              className="rounded-full bg-luxury-navy px-4.5 py-2 font-sans text-[0.7rem] font-bold tracking-widest uppercase text-white transition-all duration-300 hover:bg-gold-accent hover:text-luxury-navy cursor-pointer"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
