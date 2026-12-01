

export type ServiceCategoryId =
  | 'general-plumbing'
  | 'drainage'
  | 'heating-hot-water'
  | 'bathrooms'
  | 'specialist';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  categoryId: ServiceCategoryId;
  enabled: boolean;
  requiresCredentials?: boolean; 
  icon: string;
  metaDescription: string;
  whatItCovers: string[];
  commonIssues: string[];
  processNotes: string[];
  faqs: { question: string; answer: string }[];
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  title: string;
  description: string;
  icon: string;
  enabled: boolean; 
}

export const categories: ServiceCategory[] = [
  {
    id: 'general-plumbing',
    title: 'General Plumbing',
    description: 'Everyday plumbing repairs, installations and maintenance for homes and light commercial properties.',
    icon: 'wrench',
    enabled: true, 
  },
  {
    id: 'drainage',
    title: 'Drainage',
    description: 'Drain clearance, investigation and related drainage support.',
    icon: 'drain',
    enabled: false,
  },
  {
    id: 'heating-hot-water',
    title: 'Heating & Hot Water',
    description: 'Heating system support and hot-water solutions. Gas and regulated work require confirmed credentials.',
    icon: 'radiator',
    enabled: false,
  },
  {
    id: 'bathrooms',
    title: 'Bathrooms & Wet Rooms',
    description: 'Bathroom plumbing, fixtures and wet-room related work.',
    icon: 'shower',
    enabled: false,
  },
  {
    id: 'specialist',
    title: 'Specialist Services',
    description: 'Specialist plumbing tasks and additional support services.',
    icon: 'pipe',
    enabled: false,
  },
];

export const services: ServiceItem[] = [
  
  {
    id: 'general-plumbing',
    slug: 'general-plumbing',
    title: 'General Plumbing',
    shortDescription: 'Broad plumbing support covering common household and light commercial needs.',
    categoryId: 'general-plumbing',
    enabled: true,
    icon: 'wrench',
    metaDescription: 'General plumbing services from Oceanic Plumbing — repairs, installations and maintenance.',
    whatItCovers: [
      'Pipework assessment and basic repairs',
      'Tap, valve and fixture work',
      'Toilet and cistern support',
      'General leak investigation',
      'Routine maintenance checks',
    ],
    commonIssues: [
      'Dripping taps and running toilets',
      'Low water pressure concerns',
      'Visible pipe leaks',
      'Fixture replacement needs',
    ],
    processNotes: [
      'Describe the issue or goal clearly.',
      'We discuss options and next steps.',
      'Work is arranged only after agreement on scope.',
    ],
    faqs: [
      {
        question: 'Do you offer emergency call-outs?',
        answer: 'Emergency availability is confirmed separately by the owner. Please call or message to discuss urgency.',
      },
      {
        question: 'Can you help with both repairs and new installations?',
        answer: 'Yes, where the specific service is offered. Scope is confirmed case by case.',
      },
    ],
  },
  {
    id: 'plumbing-repairs',
    slug: 'plumbing-repairs',
    title: 'Plumbing Repairs',
    shortDescription: 'Targeted repairs for common plumbing faults and wear.',
    categoryId: 'general-plumbing',
    enabled: true,
    icon: 'wrench',
    metaDescription: 'Plumbing repair services — taps, toilets, leaks and more.',
    whatItCovers: [
      'Tap and mixer repairs or replacement',
      'Toilet flush and cistern repairs',
      'Minor pipe and joint repairs',
      'Isolation valve and stopcock support',
    ],
    commonIssues: [
      'Persistent drips',
      'Flush mechanism failure',
      'Loose or noisy fixtures',
    ],
    processNotes: [
      'Share photos or a clear description where possible.',
      'We assess and recommend a practical path forward.',
    ],
    faqs: [
      {
        question: 'Will you always recommend replacement?',
        answer: 'No. Repair is preferred when it is the sensible, durable option.',
      },
    ],
  },
  {
    id: 'plumbing-installations',
    slug: 'plumbing-installations',
    title: 'Plumbing Installations',
    shortDescription: 'New fixtures and carefully planned plumbing installations.',
    categoryId: 'general-plumbing',
    enabled: true,
    icon: 'tap',
    metaDescription: 'Plumbing installation services for fixtures and pipework.',
    whatItCovers: [
      'New taps, basins and toilets',
      'Pipe runs for new fixtures',
      'Basic appliance connections where appropriate',
    ],
    commonIssues: [
      'Upgrading tired fixtures',
      'Adding a new point of use',
    ],
    processNotes: [
      'Clarify the desired outcome and any constraints.',
      'Materials and approach are agreed before work starts.',
    ],
    faqs: [],
  },
  {
    id: 'leak-detection',
    slug: 'leak-detection',
    title: 'Leak Detection Support',
    shortDescription: 'Help locating and understanding water leaks.',
    categoryId: 'general-plumbing',
    enabled: true,
    icon: 'droplet',
    metaDescription: 'Support for identifying and addressing water leaks.',
    whatItCovers: [
      'Visual investigation of visible leaks',
      'Guidance on next steps',
      'Coordination with specialist detection if needed',
    ],
    commonIssues: [
      'Unexplained high water use',
      'Damp patches or staining',
      'Audible running water',
    ],
    processNotes: [
      'Describe symptoms and any recent works.',
      'Further investigation methods are discussed if required.',
    ],
    faqs: [],
  },
  {
    id: 'pipework-repairs',
    slug: 'pipework-repairs',
    title: 'Pipework Repairs',
    shortDescription: 'Repair and replacement of damaged or failing pipe sections.',
    categoryId: 'general-plumbing',
    enabled: true,
    icon: 'pipe',
    metaDescription: 'Pipework repair and replacement services.',
    whatItCovers: [
      'Section replacement',
      'Joint and fitting repairs',
      'Material matching where practical',
    ],
    commonIssues: [
      'Corroded or pin-holed pipe',
      'Failed joints',
      'Frost or impact damage',
    ],
    processNotes: [
      'Access and material type affect the approach.',
      'Isolation and safety are prioritised.',
    ],
    faqs: [],
  },

  
  {
    id: 'drain-clearance',
    slug: 'drain-clearance',
    title: 'Drain Clearance',
    shortDescription: 'Clearing blocked drains and related drainage support.',
    categoryId: 'drainage',
    enabled: false,
    icon: 'drain',
    metaDescription: 'Drain clearance and blockage support.',
    whatItCovers: ['Blockage clearance', 'Basic investigation'],
    commonIssues: ['Slow drains', 'Standing water'],
    processNotes: ['Describe location and symptoms.'],
    faqs: [],
  },

  
  {
    id: 'boiler-support',
    slug: 'boiler-support',
    title: 'Boiler Support',
    shortDescription: 'Boiler-related support. Requires confirmed Gas Safe (or equivalent) credentials.',
    categoryId: 'heating-hot-water',
    enabled: false,
    requiresCredentials: true,
    icon: 'radiator',
    metaDescription: 'Boiler support services — credentials required.',
    whatItCovers: [],
    commonIssues: [],
    processNotes: ['This service remains unavailable until qualifications are confirmed.'],
    faqs: [],
  },
  {
    id: 'unvented-cylinders',
    slug: 'unvented-cylinders',
    title: 'Unvented Hot Water Cylinders',
    shortDescription: 'Unvented cylinder work. Requires confirmed qualifications.',
    categoryId: 'heating-hot-water',
    enabled: false,
    requiresCredentials: true,
    icon: 'cylinder',
    metaDescription: 'Unvented cylinder services — credentials required.',
    whatItCovers: [],
    commonIssues: [],
    processNotes: ['This service remains unavailable until qualifications are confirmed.'],
    faqs: [],
  },

  
  {
    id: 'bathroom-plumbing',
    slug: 'bathroom-plumbing',
    title: 'Bathroom Plumbing',
    shortDescription: 'Plumbing work associated with bathroom fixtures and layouts.',
    categoryId: 'bathrooms',
    enabled: false,
    icon: 'shower',
    metaDescription: 'Bathroom plumbing services.',
    whatItCovers: [],
    commonIssues: [],
    processNotes: [],
    faqs: [],
  },
];

export function getEnabledServices(): ServiceItem[] {
  return services.filter((s) => s.enabled && !s.requiresCredentials);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug && s.enabled);
}

export function getServicesByCategory(categoryId: ServiceCategoryId): ServiceItem[] {
  return services.filter((s) => s.categoryId === categoryId && s.enabled);
}

export function getEnabledCategories(): ServiceCategory[] {
  return categories.filter((c) => {
    if (c.enabled) return true;
    return getServicesByCategory(c.id).length > 0;
  });
}
