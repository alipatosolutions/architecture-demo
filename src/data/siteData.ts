export interface SculptedSlide {
  id: string;
  image: string;
  title: string;
  role: string;
  architect: string;
  location: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'Residences' | 'Interiors' | 'Retreats';
  badge: string;
  location: string;
  year: string;
  area: string;
  architect: string;
  image: string;
  summary: string;
  description: string;
  highlights: string[];
}

export interface ServiceDiscipline {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  deliverables: string[];
}

export interface ProcessPhase {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface StudioMetric {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  project: string;
  location: string;
}

export const navLinks = [
  { label: 'Projects', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const sculptedSlides: SculptedSlide[] = [
  {
    id: 'limestone-pavilion',
    image: '/images/sculpted-4.jpg',
    title: 'Warm Taupe Living Pavilion',
    role: 'Lead Architect',
    architect: 'David Chen',
    location: 'Big Sur, California',
  },
  {
    id: 'timber-gallery',
    image: '/images/sculpted-3.jpg',
    title: 'Cedar & Stone Gallery Residence',
    role: 'Principal Interior Architect',
    architect: 'Elena Vance',
    location: 'Melbourne, Australia',
  },
  {
    id: 'daylight-atelier',
    image: '/images/sculpted-1.jpg',
    title: 'Sunlit Atelier Living',
    role: 'Design Director',
    architect: 'Marcus Sterling',
    location: 'Zurich, Switzerland',
  },
  {
    id: 'canopy-house',
    image: '/images/sculpted-2.jpg',
    title: 'Courtyard Canopy House',
    role: 'Senior Partner',
    architect: 'Sora Takahashi',
    location: 'Kyoto, Japan',
  },
];

export const serviceDisciplines: ServiceDiscipline[] = [
  {
    index: '01',
    title: 'Bespoke Residences',
    subtitle: 'Ground-up Architectural Design',
    description:
      'Site-responsive private homes sculpted from steel, stone, and natural timber—engineered for passive climate performance and effortless indoor-outdoor living.',
    image: '/images/service-residential.jpg',
    deliverables: ['Site Feasibility & Solar Studies', 'Full Architectural Engineering', 'Custom Structural Detailing'],
  },
  {
    index: '02',
    title: 'Interior Architecture',
    subtitle: 'Tactile Minimalist Environments',
    description:
      'Cohesive interior volumes where custom millwork, honed travertine, acoustic plaster, and concealed architectural lighting elevate everyday rituals.',
    image: '/images/process-studio.jpg',
    deliverables: ['Spatial Flow & Joinery', 'Bespoke Furniture Curation', 'Architectural Lighting Design'],
  },
  {
    index: '03',
    title: 'Sustainable Masterplanning',
    subtitle: 'Landscape & Net-Zero Integration',
    description:
      'Holistic estate planning uniting native landscapes, reflection pools, geothermal envelopes, and solar-integrated rooflines for generational resilience.',
    image: '/images/service-landscape.jpg',
    deliverables: ['LEED & Passive House Strategy', 'Landscape & Courtyard Architecture', 'Low-Carbon Material Sourcing'],
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'urban-loft',
    title: 'Urban Loft',
    category: 'Interiors',
    badge: 'Residential Interior',
    location: 'SoHo, New York',
    year: '2025',
    area: '3,400 sq ft',
    architect: 'David Chen',
    image: '/images/urban-loft.jpg',
    summary:
      'Industrial heritage reimagined with soaring daylight windows, warm oak textures, and quiet modern luxury.',
    description:
      'Designed around natural daylight and tactile materiality, Urban Loft transforms an open-plan residence into a calm metropolitan sanctuary. Custom leather and bouclé furnishings pair with wide-plank oak floors and clean architectural lines.',
    highlights: [
      'Passive solar daylighting across 14-foot apertures',
      'FSC-certified European white oak millwork',
      'Integrated radiant floor heating & acoustic glazing',
    ],
  },
  {
    id: 'coastal-villa',
    title: 'Coastal Villa',
    category: 'Residences',
    badge: 'Bespoke Residence',
    location: 'Malibu, California',
    year: '2026',
    area: '6,850 sq ft',
    architect: 'Elena Vance',
    image: '/images/hero-villa.jpg',
    summary:
      'Cantilevered architecture and warm vertical cedar framing uninterrupted twilight horizons above the coast.',
    description:
      'Anchored into a coastal bluff, Coastal Villa balances bold cantilevered geometry with warm, slatted timber screens and floor-to-ceiling frameless glass. At dusk, recessed architectural lighting turns the structure into a luminous coastal lantern.',
    highlights: [
      'Net-zero solar roof array with battery storage',
      'Marine-grade architectural bronze & western red cedar',
      'Seamless indoor-outdoor cantilevered terrace',
    ],
  },
  {
    id: 'mountain-retreat',
    title: 'Mountain Retreat',
    category: 'Retreats',
    badge: 'Alpine Sanctuary',
    location: 'Aspen, Colorado',
    year: '2025',
    area: '4,200 sq ft',
    architect: 'Sora Takahashi',
    image: '/images/mountain-retreat.jpg',
    summary:
      'An open-plan alpine sanctuary designed in weathered timber and glass for serene mountain living.',
    description:
      'Nestled on an elevated ridge surrounded by evergreens, Mountain Retreat pairs a crisp gabled silhouette with triple-glazed panoramic windows. Every sightline frames the changing alpine light from sunrise through twilight.',
    highlights: [
      'High-efficiency geothermal heating envelope',
      'Locally sourced charred timber exterior cladding',
      'Zero-impact elevated foundation preserving alpine flora',
    ],
  },
  {
    id: 'horizon-courtyard',
    title: 'Horizon Courtyard',
    category: 'Residences',
    badge: 'Modern Villa',
    location: 'Palm Springs, California',
    year: '2025',
    area: '5,600 sq ft',
    architect: 'Marcus Sterling',
    image: '/images/portfolio-desert.jpg',
    summary:
      'Crisp monolithic planes and a mirror-calm lap pool engineered for desert light and thermal serenity.',
    description:
      'Built to embrace desert clarity, Horizon Courtyard pairs deep shaded overhangs with reflective water surfaces that naturally cool the interior terrace throughout the summer months.',
    highlights: [
      'Passive cross-ventilation courtyard plan',
      'Thermal-mass architectural concrete walls',
      'Zero-edge saltwater reflection pool',
    ],
  },
  {
    id: 'canopy-pavilion',
    title: 'Canopy Suite',
    category: 'Interiors',
    badge: 'Private Sanctuary',
    location: 'Kyoto, Japan',
    year: '2024',
    area: '2,950 sq ft',
    architect: 'Sora Takahashi',
    image: '/images/portfolio-pavilion.jpg',
    summary:
      'Perforated architectural screens filtering morning canopy light across minimalist oak and linen suites.',
    description:
      'An intimate residence centered on quiet contemplation, where bespoke steel brise-soleil panels filter shifting sunlight across warm natural timber floors and serene minimalist sleeping quarters.',
    highlights: [
      'Custom perforated aluminum privacy screens',
      'Natural lime-plaster humidity-regulating walls',
      'Acoustic cedar-slat ceiling treatments',
    ],
  },
  {
    id: 'cedar-overlook',
    title: 'Cedar Overlook',
    category: 'Retreats',
    badge: 'Woodland Estate',
    location: 'Byron Bay, Australia',
    year: '2026',
    area: '5,100 sq ft',
    architect: 'Elena Vance',
    image: '/images/service-interior.jpg',
    summary:
      'Double-height cedar and blackened steel volumes hovering gently over coastal woodland.',
    description:
      'Designed for multi-generational living, Cedar Overlook pairs a dramatic soaring double-height entry gallery with expansive north-facing terraces that welcome ocean breezes year-round.',
    highlights: [
      'Rainwater harvesting & greywater garden loop',
      'Sustainably harvested native Australian blackbutt timber',
      'Double-height thermal chimney atrium',
    ],
  },
];

export const processPhases: ProcessPhase[] = [
  {
    step: '01',
    title: 'Site & Atmospheric Study',
    duration: 'Weeks 1–4',
    description:
      'We analyze topography, prevailing winds, solar arcs, and surrounding vistas so the architecture feels born from the land itself.',
  },
  {
    step: '02',
    title: 'Sculptural Massing & 3D Light',
    duration: 'Weeks 5–10',
    description:
      'Physical scale models and real-time daylight simulations refine every cantilever, shadow gap, and sightline before engineering begins.',
  },
  {
    step: '03',
    title: 'Materiality & Bespoke Joinery',
    duration: 'Weeks 11–18',
    description:
      'Direct sourcing of honed travertine, FSC cedar, architectural bronze, and hand-troweled limewash for enduring tactile patina.',
  },
  {
    step: '04',
    title: 'Turnkey Realization',
    duration: 'Construction',
    description:
      'Dedicated on-site architectural supervision from foundation pour to final furniture placement and lighting calibration.',
  },
];

export const studioMetrics: StudioMetric[] = [
  { value: '50+', label: 'Global Projects Completed' },
  { value: '18', label: 'International Design Awards' },
  { value: '100%', label: 'Sustainable Material Spec' },
  { value: '4', label: 'Studios Worldwide' },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'Your Business Name turned a steep, challenging coastal lot into the calmest place we have ever lived. Every sunset feels framed specifically for our family.',
    author: 'Claire & Henrik Lindqvist',
    project: 'Coastal Villa',
    location: 'Malibu, CA',
  },
  {
    quote:
      'Their obsession with natural light and shadow transformed our SoHo loft. Nothing feels decorative—every line and material has quiet purpose.',
    author: 'Jonathan Reyes',
    project: 'Urban Loft',
    location: 'New York, NY',
  },
  {
    quote:
      'From geothermal engineering to the smallest bronze door pull, the precision and serenity of their process is unmatched.',
    author: 'Kenji Watanabe',
    project: 'Canopy Suite',
    location: 'Kyoto, Japan',
  },
];

export const pressMentions = [
  'ARCHITECTURAL DIGEST',
  'DEZEEN',
  'WALLPAPER*',
  'DWELL',
  'MONOCLE',
];
