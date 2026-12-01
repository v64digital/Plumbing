

export interface BusinessConfig {
  name: string;
  tagline: string;
  phone: {
    display: string;
    tel: string;
  };
  whatsapp: {
    display: string;
    url: string;
  };
  email: string | null;
  address: {
    line1: string | null;
    line2: string | null;
    city: string | null;
    region: string | null;
    postcode: string | null;
    country: string | null;
  };
  legal: {
    entityName: string | null;
    companyNumber: string | null;
    vatNumber: string | null;
  };
  hours: {
    opening: string | null;
    emergency: string | null;
  };
  social: {
    tiktok: string;
    facebook: string;
    youtube: string;
    instagram: string;
    linkedin: string;
    x: string;
    pinterest: string;
    threads: string;
    telegram: string;
    reddit: string;
    snapchat: string;
  };
  serviceAreas: string[];
}

export interface DeveloperConfig {
  name: string;
  url: string;
  logo: string;
}

const v64 = 'https://www.tiktok.com/@V64digital';

export const developerConfig: DeveloperConfig = {
  name: 'V64 Digital',
  url: 'https://v64digital.com',
  logo: '/images/v64-digital.jpg',
};

export const business: BusinessConfig = {
  name: 'Oceanic Plumbing',
  tagline: 'Professional plumbing services with care and clarity',
  phone: {
    display: '+1 825-394-2382',
    tel: 'tel:+18253942382',
  },
  whatsapp: {
    display: '+2348071038973',
    url: 'https://wa.me/2348071038973',
  },
  email: 'info@v64digital.com',
  address: {
    line1: null,
    line2: null,
    city: null,
    region: null,
    postcode: null,
    country: null,
  },
  legal: {
    entityName: null,
    companyNumber: null,
    vatNumber: null,
  },
  hours: {
    opening: null,
    emergency: null,
  },
  social: {
    tiktok: 'https://www.tiktok.com/@V64digital',
    facebook: 'https://www.facebook.com/V64digital',
    youtube: 'https://www.youtube.com/@V64digital',
    instagram: v64,
    linkedin: v64,
    x: v64,
    pinterest: v64,
    threads: v64,
    telegram: v64,
    reddit: v64,
    snapchat: v64,
  },
  serviceAreas: [],
};

export const hasAddress = (): boolean =>
  Boolean(business.address.line1 || business.address.city);

export const hasEmail = (): boolean => Boolean(business.email);

export const hasServiceAreas = (): boolean => business.serviceAreas.length > 0;
