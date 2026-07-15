import { Property, Agent, Testimonial, BlogPost } from './types';

// Importing generated premium images
import villaHero from './assets/images/luxury_villa_hero_1784117944508.jpg';
import penthouseView from './assets/images/luxury_penthouse_view_1784117959760.jpg';
import officeLobby from './assets/images/luxury_office_lobby_1784117974111.jpg';
import modernCabin from './assets/images/luxury_modern_cabin_1784117989589.jpg';
import estateMansion from './assets/images/luxury_estate_mansion_1784118003545.jpg';

export const ABOUT_OFFICE_IMAGE = officeLobby;

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    name: 'The Lumina Pavilion',
    category: 'Luxury Villa',
    location: 'Monaco, French Riviera',
    price: '$24,500,000',
    numericPrice: 24500000,
    bedrooms: 6,
    bathrooms: 8,
    area: '9,850 Sq Ft',
    tag: 'Signature Listing',
    description: 'Positioned above the iconic coastline of Monaco, The Lumina Pavilion represents the absolute zenith of modern Mediterranean luxury. This architectural marvel features dynamic cantilevers, double-height floor-to-ceiling glass paneling, a 30-meter heated infinity pool, and custom automated glass facades that seamlessly dissolve the boundaries between the plush interior and the marine horizon. Complete with a private helipad, custom subterranean car vault, and a state-of-the-art wellness wing.',
    image: villaHero,
    images: [
      villaHero,
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Infinity Edge Pool', 'Helipad Access', 'Subterranean Car Gallery', 'Wellness Spa', 'Smart Home Integration', 'Wine Cellar'],
    isFeatured: true
  },
  {
    id: 'prop-2',
    name: 'Aurelia Sky Penthouse',
    category: 'Penthouse',
    location: 'Park Avenue, Manhattan, NY',
    price: '$18,900,000',
    numericPrice: 18900000,
    bedrooms: 4,
    bathrooms: 5,
    area: '6,400 Sq Ft',
    tag: 'Sky Collection',
    description: 'Floating high above Manhattan, this ultra-luxurious full-floor penthouse delivers unrivaled 360-degree vistas of Central Park and the city skyline. Designed by legendary architects, the Aurelia features solid white-oak floors, Arabescato marble baths, a private lift landing, and a majestic double-height grand salon. Residents gain access to an exclusive range of white-glove services, including 24/7 concierge, private dining, valet, and a wellness center.',
    image: penthouseView,
    images: [
      penthouseView,
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['360-Degree Views', 'Private Lift Access', '24/7 Concierge Service', 'Arabescato Marble Baths', 'Double-Height Salon', 'Central Park Views'],
    isFeatured: true
  },
  {
    id: 'prop-3',
    name: 'The Obsidian Sanctuary',
    category: 'Farmhouse',
    location: 'Aspen, Colorado',
    price: '$12,200,000',
    numericPrice: 12200000,
    bedrooms: 5,
    bathrooms: 6,
    area: '7,100 Sq Ft',
    tag: 'Alpine Minimalist',
    description: 'Embraced by towering pines and snow-capped peaks, The Obsidian Sanctuary redefine mountain living. Structured with massive dark-finished steel arches, premium local gray basalt, and towering glazed walls, this chalet harmonizes modern brutalism with warm alpine craftsmanship. Featuring dual outdoor heated hot tubs, a private ski-in/ski-out lounge, and master suites with dual hearths.',
    image: modernCabin,
    images: [
      modernCabin,
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Ski-in / Ski-out', 'Dual Outdoor Hot Tubs', 'Basalt Fireplaces', 'Private Theater Room', 'Professional Chef Kitchen', 'Heated Driveway'],
    isFeatured: true
  },
  {
    id: 'prop-4',
    name: 'The Belvedere Manor',
    category: 'Luxury Villa',
    location: 'Saint-Tropez, France',
    price: '$29,000,000',
    numericPrice: 29000000,
    bedrooms: 8,
    bathrooms: 10,
    area: '14,200 Sq Ft',
    tag: 'Heritage Estate',
    description: 'Exuding neoclassical French grandeur fused with contemporary mastercraft, the Belvedere Manor stands as one of Saint-Tropez\'s most historically significant estates. The stone facade gives way to sweeping galleries, manicured European boxwood gardens, and cascading custom marble fountains. A separate staff guest villa, private olive grove, and a secure deep-water dock highlight the waterfront property.',
    image: estateMansion,
    images: [
      estateMansion,
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Waterfront Access', 'Private Deep-Water Dock', 'Manicured French Gardens', 'Separate Staff Quarters', 'Olive Grove', 'Helipad Ready'],
    isFeatured: true
  },
  {
    id: 'prop-5',
    name: 'The Eclipse Tower Penthouse',
    category: 'Apartment',
    location: 'Roppongi Hills, Tokyo, Japan',
    price: '$9,800,000',
    numericPrice: 9800000,
    bedrooms: 3,
    bathrooms: 3.5,
    area: '4,100 Sq Ft',
    tag: 'Zen Modern',
    description: 'An architectural tribute to Japanese minimalism and premium international luxury. High atop Tokyo, the Eclipse Penthouse showcases pristine cedarwood finishes, natural stone columns, tatami meditation salons, and custom automated lighting designed by world-renowned specialists. Framed by striking glass walls capturing absolute views of Tokyo Tower.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Tokyo Tower View', 'Cedarwood Finish', 'Tatami Meditation Room', 'Automated Lighting', 'Sky Garden Terrace'],
    isFeatured: false
  },
  {
    id: 'prop-6',
    name: 'Elysian Heights Estate Plot',
    category: 'Plot',
    location: 'Beverly Hills, Los Angeles, CA',
    price: '$15,400,000',
    numericPrice: 15400000,
    bedrooms: 0,
    bathrooms: 0,
    area: '2.4 Acres',
    tag: 'Development Site',
    description: 'A once-in-a-generation development opportunity to construct a bespoke architectural estate in the prestigious heart of Beverly Hills. Situated on an private promontory, this fully permitted 2.4-acre lot features pre-graded pads and approved architectural concepts for a 20,000 sq ft glass pavilion capturing endless vistas from the city grid to the Pacific Ocean.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['2.4-Acre Promontory', 'Pre-graded Building Pad', 'Ocean-to-City Views', 'Fully Permitted Plans', 'Private Gated Entrance'],
    isFeatured: false
  },
  {
    id: 'prop-7',
    name: 'Alpha Core Headquarters',
    category: 'Commercial Space',
    location: 'Chiyoda District, Tokyo',
    price: '$45,000,000',
    numericPrice: 45000000,
    bedrooms: 0,
    bathrooms: 15,
    area: '42,000 Sq Ft',
    tag: 'Institutional Core',
    description: 'Designed as a signature corporate anchor in Tokyo\'s financial heartbeat, Chiyoda. This masterpiece of high-tech steel framing, ultra-transparent double-layered structural glass, and smart environmental control loops boasts multiple boardrooms, executive penthouse offices, secure automated server levels, and deep basement secure parking tiers.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Double-Layer Smart Glass', 'Executive Boardrooms', 'Subterranean Vault Parking', 'LEED Platinum Certified'],
    isFeatured: false
  },
  {
    id: 'prop-8',
    name: 'The Solace Sanctuary',
    category: 'Farmhouse',
    location: 'Siena, Tuscany, Italy',
    price: '$7,900,000',
    numericPrice: 7900000,
    bedrooms: 6,
    bathrooms: 6.5,
    area: '8,400 Sq Ft',
    tag: 'Classic Tuscan',
    description: 'An enchanting estate overlooking the rolling hills of Chianti in Tuscany. Merging meticulously restored 16th-century architectural stonework with breathtaking contemporary Italian interiors. Complete with private olive presses, an expansive vineyard, a vaulted stone tasting cellar, and a breathtaking natural stone swimming reservoir.',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Private Chianti Vineyard', 'Olive Oil Pressing House', '16th Century Restored Stone', 'Tasting Cellar'],
    isFeatured: false
  }
];

export const AGENTS: Agent[] = [
  {
    id: 'agent-1',
    name: 'Charles Belmont',
    role: 'Senior Vice President & Managing Partner',
    experience: '18 Years',
    specialization: 'Ultra-High-Net-Worth Portfolios',
    phone: '+1 (555) 900-3882',
    email: 'c.belmont@primenest.com',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    listingsCount: 42
  },
  {
    id: 'agent-2',
    name: 'Victoria Vance',
    role: 'Global Elite Real Estate Advisor',
    experience: '12 Years',
    specialization: 'Waterfront Estates & Penthouses',
    phone: '+33 6 9002 5410',
    email: 'v.vance@primenest.com',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    listingsCount: 29
  },
  {
    id: 'agent-3',
    name: 'Alistair Sterling',
    role: 'Managing Director, Asia-Pacific Markets',
    experience: '15 Years',
    specialization: 'International Development & Plots',
    phone: '+81 3 5550 9988',
    email: 'a.sterling@primenest.com',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    listingsCount: 31
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Lord Richard Mountbatten',
    role: 'Entrepreneur & Philanthropist',
    propertyBought: 'The Lumina Pavilion, Monaco',
    comment: 'PrimeNest Realty provides a caliber of service that is practically non-existent elsewhere. Their discretion, absolute market command, and pristine negotiation yielded an acquisition process that was entirely flawless.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    stars: 5
  },
  {
    id: 'test-2',
    name: 'Alexandra Kvant',
    role: 'Venture Capitalist',
    propertyBought: 'Aurelia Sky Penthouse, NY',
    comment: 'Buying high-end assets in Manhattan can be exceptionally exhausting. Charles Belmont and the PrimeNest team handled everything server-side. From the private tours to final closings, they were outstanding.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    stars: 5
  },
  {
    id: 'test-3',
    name: 'Marcus Sterling',
    role: 'Tech Founder & Yacht Collector',
    propertyBought: 'The Obsidian Sanctuary, Aspen',
    comment: 'Exceptional professionalism. Victoria Vance secured a off-market forest estate that I didn\'t even know was up for consideration. Truly a premier firm for discerning buyers.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    stars: 5
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Blueprint of Discretion: Real Estate for the Ultra-Wealthy',
    excerpt: 'An elite analysis of off-market private listings, non-disclosure acquisitions, and high-security asset diversification.',
    category: 'Real Estate Investment Tips',
    date: 'June 28, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    author: 'Charles Belmont',
    content: 'Acquiring premier real estate at the institutional or ultra-high-net-worth tier requires a total shift in typical transaction protocols. Traditional MLS systems are bypassed in favor of private networks where transactions occur entirely in stealth. This guide explores the structure of non-disclosure agreements, private trust ownership systems, and secure offshore capital routing to protect wealth while securing breathtaking heritage estates.'
  },
  {
    id: 'blog-2',
    title: 'Aesthetic Purity: The Rise of Minimalist Brutalism in Modern Mansions',
    excerpt: 'How leading architects are pairing exposed monolithic raw concrete with custom premium warm materials.',
    category: 'Buying Guide',
    date: 'July 05, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    author: 'Victoria Vance',
    content: 'We are observing a massive design evolution. The traditional gilded aesthetic is stepping aside for highly purified geometries, natural light sculpting, and architectural honesty. The intersection of architectural raw concrete, premium European stone, and warm organic cedar wood creates a sensory experience that is incredibly soothing, minimal, and profoundly high-end.'
  },
  {
    id: 'blog-3',
    title: 'Trophy Asset Inflation: Global Coastal & Alpine Market Forecast',
    excerpt: 'Unveiling key market factors inflating high-end properties in London, Monaco, Aspen and Tokyo.',
    category: 'Property Trends',
    date: 'July 12, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    author: 'Alistair Sterling',
    content: 'As international capital searches for robust safe havens, trophy properties in core luxury locations are seeing record levels of demand. The limited supply of oceanfront Monaco villas or ski-in/ski-out Aspen estates makes them highly resilient financial instruments. In this deep-dive market report, we break down historical growth, municipal building constraints, and projections for the next five years.'
  }
];
