import { business } from './business';

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
  hidden?: boolean;
}

export const mainNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'All Services', path: '/services' },
      { label: 'General Plumbing', path: '/services/general-plumbing' },
      { label: 'Plumbing Repairs', path: '/services/plumbing-repairs' },
      { label: 'Installations', path: '/services/plumbing-installations' },
      { label: 'Leak Detection', path: '/services/leak-detection' },
      { label: 'Pipework', path: '/services/pipework-repairs' },
    ],
  },
  { label: 'Projects', path: '/projects' },
  { label: 'Process', path: '/process' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Blog', path: '/blog', hidden: true }, 
  { label: 'Areas', path: '/areas', hidden: true }, 
  { label: 'Contact', path: '/contact' },
];

export const footerNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Process', path: '/process' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact', path: '/contact' },
  { label: 'Request a Quote', path: '/request-quote' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
];

export const dockItems = [
  { id: 'quote', label: 'Get a Quote', path: '/request-quote', icon: 'quote', type: 'route' as const },
  { id: 'call', label: 'Call', path: business.phone.tel, icon: 'phone', type: 'tel' as const },
  { id: 'home', label: 'Home', path: '/', icon: 'home', type: 'route' as const },
  { id: 'services', label: 'Services', path: '/services', icon: 'services', type: 'route' as const },
  { id: 'whatsapp', label: 'WhatsApp', path: business.whatsapp.url, icon: 'whatsapp', type: 'external' as const },
];
