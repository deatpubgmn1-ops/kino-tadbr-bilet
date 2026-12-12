import { useState, useEffect, useCallback } from 'react';
import { DemoBooking, DemoUserProfile } from '../types/event';
import { EVENTS } from '../data/events';

const FAVORITES_KEY = 'evently_favorites_v1';
const BOOKINGS_KEY = 'evently_bookings_v1';
const PROFILE_KEY = 'evently_profile_v1';

const DEFAULT_FAVORITES: string[] = ['evt-001', 'evt-056', 'evt-034'];

const DEFAULT_PROFILE: DemoUserProfile = {
  fullName: 'Azizbek Karimov',
  phone: '+998 90 123 45 67',
  email: 'azizbek.karimov@example.uz',
  city: 'Toshkent',
};

function createInitialBookings(): DemoBooking[] {
  const firstEvent = EVENTS.find((e) => e.id === 'evt-001') || EVENTS[0];
  const secondEvent = EVENTS.find((e) => e.id === 'evt-056') || EVENTS[1];
  return [
    {
      id: 'demo-bk-101',
      referenceCode: 'EVL-DEMO-8492',
      eventId: firstEvent.id,
      eventTitle: firstEvent.title,
      eventDate: firstEvent.date,
      eventTime: firstEvent.time,
      eventVenue: firstEvent.venue,
      eventCity: firstEvent.city,
      eventImage: firstEvent.image,
      tierId: firstEvent.ticketTiers[1]?.id || firstEvent.ticketTiers[0].id,
      tierName: firstEvent.ticketTiers[1]?.name || firstEvent.ticketTiers[0].name,
      unitPriceUzs: firstEvent.ticketTiers[1]?.priceUzs || firstEvent.ticketTiers[0].priceUzs,
      quantity: 2,
      totalUzs: (firstEvent.ticketTiers[1]?.priceUzs || firstEvent.ticketTiers[0].priceUzs) * 2,
      buyerName: DEFAULT_PROFILE.fullName,
      buyerPhone: DEFAULT_PROFILE.phone,
      buyerEmail: DEFAULT_PROFILE.email,
      paymentMethod: 'Payme (Demo)',
      createdAt: '2026-12-09T14:20:00Z',
      isDemo: true,
    },
    {
      id: 'demo-bk-102',
      referenceCode: 'EVL-DEMO-3715',
      eventId: secondEvent.id,
      eventTitle: secondEvent.title,
      eventDate: secondEvent.date,
      eventTime: secondEvent.time,
      eventVenue: secondEvent.venue,
      eventCity: secondEvent.city,
      eventImage: secondEvent.image,
      tierId: secondEvent.ticketTiers[0].id,
      tierName: secondEvent.ticketTiers[0].name,
      unitPriceUzs: secondEvent.ticketTiers[0].priceUzs,
      quantity: 1,
      totalUzs: secondEvent.ticketTiers[0].priceUzs,
      buyerName: DEFAULT_PROFILE.fullName,
      buyerPhone: DEFAULT_PROFILE.phone,
      buyerEmail: DEFAULT_PROFILE.email,
      paymentMethod: 'Click (Demo)',
      createdAt: '2026-12-10T09:45:00Z',
      isDemo: true,
    },
  ];
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useEventlyStore() {
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(FAVORITES_KEY, DEFAULT_FAVORITES)
  );
  const [bookings, setBookings] = useState<DemoBooking[]>(() =>
    readStorage<DemoBooking[]>(BOOKINGS_KEY, createInitialBookings())
  );
  const [profile, setProfile] = useState<DemoUserProfile>(() =>
    readStorage<DemoUserProfile>(PROFILE_KEY, DEFAULT_PROFILE)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const toggleFavorite = useCallback((eventId: string) => {
    setFavorites((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [eventId, ...prev]
    );
  }, []);

  const isFavorite = useCallback(
    (eventId: string) => favorites.includes(eventId),
    [favorites]
  );

  const addDemoBooking = useCallback(
    (input: Omit<DemoBooking, 'id' | 'referenceCode' | 'createdAt' | 'isDemo'>): DemoBooking => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const created: DemoBooking = {
        ...input,
        id: `demo-bk-${Date.now()}`,
        referenceCode: `EVL-DEMO-${randomNum}`,
        createdAt: new Date().toISOString(),
        isDemo: true,
      };
      setBookings((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const removeDemoBooking = useCallback((bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  }, []);

  const updateProfile = useCallback((next: DemoUserProfile) => {
    setProfile(next);
  }, []);

  return {
    favorites,
    bookings,
    profile,
    toggleFavorite,
    isFavorite,
    addDemoBooking,
    removeDemoBooking,
    updateProfile,
  };
}
