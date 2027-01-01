export const SITE_INFO = {
  brandName: 'Blue Ridge',
  brandSuffix: 'Septic & Well',
  fullName: 'Blue Ridge Septic & Well',
  phoneDisplay: '(828) 555-0147',
  phoneHref: 'tel:+18285550147',
  email: 'service@blueridgeseptic.example',
  hoursSummary: 'Serving Asheville & Western NC · Mon–Sat 7am–7pm',
  bannerNote: 'Routine septic pump-out: book same week',
  locationShort: 'Asheville, NC',
  serviceAreaLine: 'Buncombe, Henderson, Haywood, Transylvania, Madison & Jackson counties',
  copyrightYear: '2026',
  ownerBadgeLabel: 'Local crew · Western NC',
  ownerBadgeSub: '6 counties served',
  heroPillText: 'Local reviews · Western NC',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Care Plan', href: '#maintenance' },
  { label: 'Financing', href: '#financing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Service Areas', href: '#areas' },
  { label: 'About', href: '#about' },
] as const;

export type TriageTabId = 'repair' | 'maintenance' | 'new-system';

export interface TriageTab {
  id: TriageTabId;
  label: string;
  headlineFigure: string;
  headlineUnit: string;
  footnote: string;
  rows: Array<{ label: string; value: string }>;
}

export const HERO_TRIAGE_TABS: TriageTab[] = [
  {
    id: 'repair',
    label: 'Repair',
    headlineFigure: 'Same-week',
    headlineUnit: 'diagnostic',
    footnote: 'Upfront price before any digging or pump work starts.',
    rows: [
      { label: 'Next available', value: 'Call before noon' },
      { label: 'Typical arrival', value: 'Local WNC crew' },
      { label: 'Overtime fee', value: '$0 on emergencies' },
    ],
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    headlineFigure: '3–5 yrs',
    headlineUnit: 'typical cycle',
    footnote: 'Includes tank pumping, baffle check, and written lid notes.',
    rows: [
      { label: 'Standard visit', value: '60–90 minutes' },
      { label: 'Tank sizes', value: '1,000–2,000 gal' },
      { label: 'Inspection report', value: 'Written same day' },
    ],
  },
  {
    id: 'new-system',
    label: 'New system',
    headlineFigure: 'Flat quote',
    headlineUnit: 'on site',
    footnote: 'Soil & site review, county permit coordination, full install.',
    rows: [
      { label: 'Site evaluation', value: 'Scheduled on site' },
      { label: 'System types', value: 'Septic & drilled wells' },
      { label: 'Financing option', value: 'Ask during estimate' },
    ],
  },
];

export const HERO_GUARANTEES = [
  'Same-week scheduling across six mountain counties',
  'Upfront, flat-rate quote before any work begins',
  'Licensed septic & well technicians based locally',
] as const;

export interface HeroTrustItem {
  id: 'licensed' | 'pricing' | 'estimates';
  label: string;
}

export const HERO_TRUST_ITEMS: HeroTrustItem[] = [
  { id: 'licensed', label: 'Licensed & insured' },
  { id: 'pricing', label: 'Upfront, flat-rate pricing' },
  { id: 'estimates', label: 'Free on-site estimates' },
];

export interface HeroSplitCardItem {
  id: 'repair' | 'maintenance' | 'new-system';
  title: string;
  detail: string;
  href: string;
  bookingValue?: string;
}

export const HERO_SPLIT_CARDS: HeroSplitCardItem[] = [
  {
    id: 'repair',
    title: 'I need a repair',
    detail: 'No water or backup? Talk to a technician now.',
    href: SITE_INFO.phoneHref,
  },
  {
    id: 'maintenance',
    title: 'I need maintenance',
    detail: 'Book a pump-out or checkup in under a minute.',
    href: '#book',
    bookingValue: 'Septic Pumping',
  },
  {
    id: 'new-system',
    title: 'I need a new system',
    detail: 'Get a free on-site estimate and financing options.',
    href: '#book',
    bookingValue: 'Septic Installation',
  },
];

export const EQUIPMENT_BRANDS = [
  { name: 'Franklin Electric', note: 'Submersible motors' },
  { name: 'Goulds Water', note: 'Well pumps' },
  { name: 'Grundfos', note: 'Constant pressure' },
  { name: 'Zoeller Pump', note: 'Effluent pumps' },
  { name: 'Infiltrator', note: 'Drainfield chambers' },
  { name: 'Well-X-Trol', note: 'Pressure tanks' },
] as const;

export interface ServiceCard {
  id: string;
  title: string;
  badge?: string;
  featured?: boolean;
  description: string;
  bullets: string[];
  bookingValue: string;
  ctaLabel: string;
}

export const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 'septic-pumping',
    title: 'Septic Pumping',
    badge: 'POPULAR',
    featured: true,
    description:
      'Scheduled or overdue pump-outs for residential tanks, with clean access, a baffle check, and written condition notes.',
    bullets: ['All tank sizes', 'Filter cleaning', 'Written lid report'],
    bookingValue: 'Septic Pumping',
    ctaLabel: 'Book pumping',
  },
  {
    id: 'septic-repair',
    title: 'Septic Repair',
    badge: 'PRIORITY',
    featured: true,
    description:
      'Slow drains, wet spots, broken baffles, or alarm lights. Diagnosed clearly before we touch the ground.',
    bullets: ['Baffles & risers', 'Effluent pumps', 'Line clearing'],
    bookingValue: 'Septic Repair',
    ctaLabel: 'Book repair',
  },
  {
    id: 'septic-install',
    title: 'Septic Installation',
    description:
      'New construction and replacement systems graded and installed for steep mountain lots.',
    bullets: ['Permit coordination', 'Chamber fields', 'Full site cleanup'],
    bookingValue: 'Septic Installation',
    ctaLabel: 'Request estimate',
  },
  {
    id: 'well-drilling',
    title: 'Well Drilling',
    description:
      'Residential water wells drilled for granite ridges, cabin sites, and rural acreage across WNC.',
    bullets: ['Site assessment', 'Casing & grouting', 'Flow testing'],
    bookingValue: 'Well Drilling',
    ctaLabel: 'Schedule site visit',
  },
  {
    id: 'well-pumps',
    title: 'Well Pump Service',
    description:
      'No water, sputtering faucets, or cycling pressure switches. Submersible and jet pump service.',
    bullets: ['Pressure tanks', 'Switches & relays', 'Constant pressure'],
    bookingValue: 'Well Pump Service',
    ctaLabel: 'Book pump check',
  },
  {
    id: 'inspections',
    title: 'Home-Sale Inspections',
    description:
      'Camera and hydraulic septic inspections built for buyers, sellers, and agents.',
    bullets: ['Fast scheduling', 'Photo summary', 'Agent-ready PDF'],
    bookingValue: 'Home-Sale Inspection',
    ctaLabel: 'Book inspection',
  },
  {
    id: 'maintenance-plans',
    title: 'Maintenance Plans',
    description:
      'Keep your tank, effluent filter, and pressure tank on a steady calendar so surprises stay rare.',
    bullets: ['Annual checkup', 'Pump reminders', 'Priority dispatch'],
    bookingValue: 'Maintenance Plan',
    ctaLabel: 'Ask about plans',
  },
  {
    id: 'drainfield',
    title: 'Drainfield Service',
    description:
      'Distribution box repairs, line hydro-jetting, and yard evaluation before costly replacement.',
    bullets: ['D-box leveling', 'Root intrusion', 'Drainage grading'],
    bookingValue: 'Drainfield Service',
    ctaLabel: 'Book evaluation',
  },
];

export interface ReviewCard {
  initials: string;
  name: string;
  location: string;
  dateLabel: string;
  service: string;
  quote: string;
}

export const SAMPLE_REVIEWS: ReviewCard[] = [
  {
    initials: 'MR',
    name: 'Megan R.',
    location: 'Asheville',
    dateLabel: 'Sample review · 2026',
    service: 'Septic Repair',
    quote:
      'Alarm light came on before guests arrived. The crew walked the yard, traced a stuck float switch, quoted a flat price, and fixed it cleanly.',
  },
  {
    initials: 'DK',
    name: 'Daniel K.',
    location: 'Hendersonville',
    dateLabel: 'Sample review · 2026',
    service: 'Well Pump Service',
    quote:
      'We woke up to zero water pressure. They tested the pressure tank and control box first instead of pushing a whole new pump we did not need.',
  },
  {
    initials: 'PS',
    name: 'Priya S.',
    location: 'Black Mountain',
    dateLabel: 'Sample review · 2026',
    service: 'Home-Sale Inspection',
    quote:
      'Clear photo report sent the same afternoon so our closing stayed on track. Easy to read and straight about what was routine vs urgent.',
  },
  {
    initials: 'CM',
    name: 'Carlos M.',
    location: 'Waynesville',
    dateLabel: 'Sample review · 2026',
    service: 'Septic Pumping',
    quote:
      'Found our buried lid quickly, pumped the tank, cleaned the effluent filter, and left the grass looking untouched when they rolled out.',
  },
  {
    initials: 'HW',
    name: 'Hannah W.',
    location: 'Brevard',
    dateLabel: 'Sample review · 2026',
    service: 'Well Drilling',
    quote:
      'Walked our wooded lot carefully to pick a spot the rig could reach without tearing up the driveway. Great communication through every step.',
  },
  {
    initials: 'TB',
    name: 'Tom B.',
    location: 'Weaverville',
    dateLabel: 'Sample review · 2026',
    service: 'Maintenance Plan',
    quote:
      'Signed up after our last pump-out. Having someone remind us before a filter clogs takes one big mountain-home chore completely off our mind.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    timing: 'SAME DAY',
    title: 'Book online or call',
    description:
      'Pick a window that fits your week, or call our Asheville line for urgent backups and no-water calls.',
  },
  {
    number: '02',
    timing: 'RIGHT AWAY',
    title: 'Get a confirmation',
    description:
      'We confirm your tank location details, gate access, and service window with a real local dispatcher.',
  },
  {
    number: '03',
    timing: '20 MIN HEADS-UP',
    title: 'We text your ETA',
    description:
      'Know who is pulling up your driveway before the truck arrives. No waiting around all day.',
  },
  {
    number: '04',
    timing: 'ON SITE',
    title: 'Clear diagnosis',
    description:
      'We check the tank, pump, or pressure tank and walk you through what we find.',
  },
  {
    number: '05',
    timing: 'BEFORE WORK',
    title: 'Approve the price',
    description:
      'You see clear flat-rate options in writing before any digging, pumping, or parts replacement starts.',
  },
  {
    number: '06',
    timing: 'SAME VISIT',
    title: 'Pump, repair or drill',
    description:
      'Our stocked trucks handle most tank repairs and well pump swaps cleanly on the first trip.',
  },
  {
    number: '07',
    timing: 'FOLLOW-UP',
    title: 'Written notes & records',
    description:
      'We leave your yard neat and send service notes so you have exact records for future pumping or resale.',
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: 'Travis Boone',
    role: 'Field Supervisor',
    tenure: 'Demo profile',
    badges: ['SEPTIC', 'WNC'],
    image: '/images/tech-lead-v2.jpg',
    alt: 'Blue Ridge field supervisor standing beside a white service truck in the mountains',
  },
  {
    name: 'Elena Morales',
    role: 'Lead Inspector',
    tenure: 'Demo profile',
    badges: ['INSPECTIONS', 'GIS'],
    image: '/images/tech-female-v2.jpg',
    alt: 'Blue Ridge septic inspection specialist holding a digital tablet outdoors',
  },
  {
    name: 'Caleb Vance',
    role: 'Well & Pump Tech',
    tenure: 'Demo profile',
    badges: ['PUMPS', 'DRILLING'],
    image: '/images/tech-driller-v2.jpg',
    alt: 'Blue Ridge well and pump technician standing beside a service rig',
  },
  {
    name: 'Wyatt Callahan',
    role: 'Pump Truck Operator',
    tenure: 'Demo profile',
    badges: ['SEPTIC', 'CDL'],
    image: '/images/tech-pump-operator.jpg',
    alt: 'Pump truck operator standing beside a white service truck on a mountain gravel driveway',
  },
  {
    name: 'Maya Lin',
    role: 'Field Apprentice',
    tenure: 'Demo profile',
    badges: ['SEPTIC', 'WNC'],
    image: '/images/tech-apprentice.jpg',
    alt: 'Field apprentice holding a coiled measuring tape on a sunlit lawn with Blue Ridge mountains behind',
  },
  {
    name: 'Jude Whitaker',
    role: 'Drainfield Operator',
    tenure: 'Demo profile',
    badges: ['EXCAVATION', 'SEPTIC'],
    image: '/images/tech-excavator.jpg',
    alt: 'Drainfield operator standing beside a compact excavator on a wooded rural lot',
  },
  {
    name: 'Nadia Brooks',
    role: 'Service Coordinator',
    tenure: 'Demo profile',
    badges: ['DISPATCH', 'WNC'],
    image: '/images/tech-dispatch.jpg',
    alt: 'Service coordinator holding a clipboard beside white service vans in Western North Carolina',
  },
  {
    name: 'Owen McAllister',
    role: 'Well Drilling Helper',
    tenure: 'Demo profile',
    badges: ['DRILLING', 'PUMPS'],
    image: '/images/tech-well-helper.jpg',
    alt: 'Well drilling helper standing beside a work truck and coiled water hoses near mountain ridges',
  },
  {
    name: 'Rosa Delgado',
    role: 'Water Quality Tech',
    tenure: 'Demo profile',
    badges: ['WELLS', 'TESTING'],
    image: '/images/tech-water-quality.jpg',
    alt: 'Water quality technician holding a silver field sample case outdoors overlooking green mountain hills',
  },
] as const;

export const REPAIR_VS_REPLACE = {
  repair: {
    label: 'Repair',
    badge: 'OFTEN ALL YOU NEED',
    subtitle: 'For tanks, lines, and pumps with plenty of life left.',
    image: '/images/well-pressure-tank-v2.jpg',
    alt: 'Blue steel well pressure tank and copper manifold inside a clean utility room',
    bullets: [
      'Your tank shell or well casing is structurally sound',
      'The issue is a pump, float switch, baffle, or pressure tank',
      'Repairs restore full flow at a fraction of replacement cost',
    ],
    cta: 'Book a repair',
    bookingValue: 'Septic Repair',
  },
  replace: {
    label: 'Replace',
    badge: 'TWO OPTIONS',
    subtitle: 'For failing fields, collapsed lines, or older shallow wells.',
    image: '/images/well-drilling-v2.jpg',
    alt: 'Truck-mounted well drilling rig set up beside a wooded mountain cabin',
    bullets: [
      'Recurring backups or saturated drainfield after dry weather',
      'Low-yield well that no longer keeps up with household use',
      'Clear side-by-side estimate covering permits and grading',
    ],
    cta: 'Get an estimate',
    bookingValue: 'Septic Installation',
  },
} as const;

export const CARE_PLAN_BENEFITS = [
  {
    title: 'Annual checkup',
    description: 'Visual lid, baffle, effluent filter, and pressure tank inspection.',
    icon: 'calendar',
  },
  {
    title: 'Member savings',
    description: 'Preferred pricing on scheduled pump-outs and routine repairs.',
    icon: 'percent',
  },
  {
    title: 'Priority scheduling',
    description: 'Jump ahead when wet weather or holiday guests strain your system.',
    icon: 'zap',
  },
  {
    title: 'Complete records',
    description: 'Year-by-year service history ready whenever you sell your home.',
    icon: 'shield',
  },
] as const;

export const SERVICE_TOWNS = [
  'Asheville',
  'Hendersonville',
  'Waynesville',
  'Brevard',
  'Black Mountain',
  'Weaverville',
  'Arden',
  'Fletcher',
  'Canton',
  'Sylva',
  'Marshall',
  'Fairview',
] as const;

export const SEASONAL_OFFERS = [
  {
    id: 'pump-out',
    tag: 'ROUTINE SERVICE',
    title: 'Septic pump-out',
    priceDisplay: 'Call for rate',
    note: 'Includes tank pump-out, effluent filter rinse, and written lid notes.',
    image: '/images/septic-yard-care-v2.jpg',
    alt: 'Clean green mountain yard with a flush concrete septic riser lid',
    cta: 'Book now',
    bookingValue: 'Septic Pumping',
    featured: true,
  },
  {
    id: 'pump-check',
    tag: 'DIAGNOSTIC VISIT',
    title: 'Well & pump check',
    priceDisplay: 'Flat quote',
    note: 'Pressure switch, bladder tank, and amp-draw check with upfront repair pricing.',
    image: '/images/hero-septic-v2.jpg',
    alt: 'Technician inspecting a residential septic riser beside a service truck',
    cta: 'Book now',
    bookingValue: 'Well Pump Service',
    featured: false,
  },
  {
    id: 'site-eval',
    tag: 'NEW BUILDS & CABINS',
    title: 'Lot & site review',
    priceDisplay: 'Free call',
    note: 'Walk-through guidance for well rig access, setbacks, and county permit prep.',
    image: '/images/well-drilling-v2.jpg',
    alt: 'Well drilling rig positioned near a wooded Blue Ridge home',
    cta: 'Learn more',
    bookingValue: 'Well Drilling',
    featured: false,
  },
] as const;

export const RESOURCE_GUIDES = [
  {
    category: 'SEPTIC CARE',
    readTime: '4 min read',
    title: 'Why are my drains gurgling after heavy rain?',
    image: '/images/septic-yard-care-v2.jpg',
    alt: 'Healthy green lawn over a residential septic field in Western NC',
    href: '#faq',
  },
  {
    category: 'HOMEOWNER GUIDE',
    readTime: '5 min read',
    title: 'How often should you pump your mountain septic tank?',
    image: '/images/hero-septic-v2.jpg',
    alt: 'Technician performing routine inspection at a concrete septic riser',
    href: '#faq',
  },
  {
    category: 'WELL WATER',
    readTime: '4 min read',
    title: 'No water from your well? Three safe checks before calling.',
    image: '/images/well-pressure-tank-v2.jpg',
    alt: 'Blue well pressure tank and copper piping inside a clean utility space',
    href: '#faq',
  },
] as const;

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: '01',
    question: 'Do you charge extra for nights and weekends?',
    answer:
      'We explain our flat-rate pricing before work begins. Urgent backup and no-water calls are quoted upfront by phone before a truck rolls out.',
  },
  {
    number: '02',
    question: 'How fast can a crew get here?',
    answer:
      'Routine pumping is typically scheduled within the same week across Asheville and nearby mountain towns. Urgent backups and no-water pump calls receive priority dispatch whenever trucks are available.',
  },
  {
    number: '03',
    question: 'Should I repair or replace my system?',
    answer:
      'We always test first. A stuck float switch, worn baffle, clogged filter, or waterlogged pressure tank can usually be repaired cleanly. If a drainfield or shallow well is failing, we show you both options clearly in writing.',
  },
  {
    number: '04',
    question: 'Do you offer financing on larger jobs?',
    answer:
      'Ask our estimator during your on-site visit about payment options for replacement septic systems and new drilled wells. Terms depend on project scope and lender approval.',
  },
  {
    number: '05',
    question: 'Which septic and well brands do you service?',
    answer:
      'We work on concrete, fiberglass, and poly tanks, chamber and gravel drainfields, and major well equipment including Franklin Electric, Goulds, Grundfos, Zoeller, and Well-X-Trol pressure tanks.',
  },
];

export const BOOKING_OPTIONS = [
  'Septic Pumping',
  'Septic Repair',
  'Septic Installation',
  'Well Drilling',
  'Well Pump Service',
  'Home-Sale Inspection',
  'Drainfield Service',
  'Maintenance Plan',
  'Emergency Backup / No Water',
] as const;

export const OFFER_OPTIONS = [
  'No offer selected',
  'Routine septic pump-out',
  'Well & pump diagnostic check',
  'New lot & site review',
] as const;

export function buildFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
