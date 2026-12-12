export type EventCategory =
  | 'Konsertlar'
  | 'Festivallar'
  | 'Biznes konferensiyalar'
  | 'Texnologiya tadbirlari'
  | 'Sport tadbirlari'
  | 'Teatr'
  | 'Ko‘rgazmalar'
  | 'Ta’limiy seminarlar'
  | 'Mahorat darslari'
  | 'Ko‘ngilochar tadbirlar';

export const EVENT_CATEGORIES: EventCategory[] = [
  'Konsertlar',
  'Festivallar',
  'Biznes konferensiyalar',
  'Texnologiya tadbirlari',
  'Sport tadbirlari',
  'Teatr',
  'Ko‘rgazmalar',
  'Ta’limiy seminarlar',
  'Mahorat darslari',
  'Ko‘ngilochar tadbirlar',
];

export interface TicketTier {
  id: string;
  name: string;
  priceUzs: number;
  availableCount: number;
  perks: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  venue: string;
  city: string;
  location: string;
  description: string;
  highlights: string[];
  image: string;
  imageFocus?: string;
  ticketTiers: TicketTier[];
  organizerId: string;
  featured?: boolean;
  duration: string;
  ageLimit: string;
}

export interface OrganizerProfile {
  id: string;
  name: string;
  shortCode: string;
  specialty: EventCategory;
  city: string;
  foundedYear: number;
  bio: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  verifiedLabel: string;
}

export interface DemoBooking {
  id: string;
  referenceCode: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  eventCity: string;
  eventImage: string;
  tierId: string;
  tierName: string;
  unitPriceUzs: number;
  quantity: number;
  totalUzs: number;
  buyerName: string;
  buyerPhone: string;
  buyerEmail: string;
  paymentMethod: string;
  createdAt: string;
  isDemo: true;
}

export interface DemoUserProfile {
  fullName: string;
  phone: string;
  email: string;
  city: string;
}

export interface CheckoutSelection {
  eventId: string;
  tierId: string;
  quantity: number;
}
