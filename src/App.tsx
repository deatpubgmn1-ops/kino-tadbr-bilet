import { useState, useEffect, useCallback, useMemo } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import { EVENTS, getEventById } from './data/events';
import { getOrganizerById } from './data/organizers';
import { CheckoutSelection, EventCategory } from './types/event';
import { useEventlyStore } from './hooks/useEventlyStore';
import { AppRoute, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { EventDetailsPage } from './pages/EventDetailsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { DashboardPage } from './pages/DashboardPage';
import { OrganizerPage } from './pages/OrganizerPage';

function parseRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '') {
    return { page: 'home' };
  }
  if (clean === '/events') {
    return { page: 'events' };
  }
  if (clean.startsWith('/events/')) {
    const eventId = clean.slice('/events/'.length);
    if (getEventById(eventId)) {
      return { page: 'event-details', eventId };
    }
    return { page: 'events' };
  }
  if (clean === '/checkout') {
    return { page: 'checkout' };
  }
  if (clean === '/dashboard') {
    return { page: 'dashboard', tab: 'bookings' };
  }
  if (clean.startsWith('/organizers/')) {
    const organizerId = clean.slice('/organizers/'.length);
    return { page: 'organizer', organizerId };
  }
  return { page: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'events':
      return '/events';
    case 'event-details':
      return `/events/${route.eventId}`;
    case 'checkout':
      return '/checkout';
    case 'dashboard':
      return '/dashboard';
    case 'organizer':
      return `/organizers/${route.organizerId}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromPath(window.location.pathname)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'Barchasi'>(
    'Barchasi'
  );
  const [checkoutSelection, setCheckoutSelection] = useState<CheckoutSelection | null>(null);

  const {
    favorites,
    bookings,
    profile,
    toggleFavorite,
    isFavorite,
    addDemoBooking,
    removeDemoBooking,
    updateProfile,
  } = useEventlyStore();

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetPath = routeToPath(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchToCatalog = useCallback(
    (query: string, category: EventCategory | 'Barchasi') => {
      setSearchQuery(query);
      setSelectedCategory(category);
      navigate({ page: 'events' });
    },
    [navigate]
  );

  const handleProceedToCheckout = useCallback(
    (selection: CheckoutSelection) => {
      setCheckoutSelection(selection);
      navigate({ page: 'checkout' });
    },
    [navigate]
  );

  const favoriteEvents = useMemo(
    () => EVENTS.filter((e) => favorites.includes(e.id)),
    [favorites]
  );

  const activeEvent =
    route.page === 'event-details'
      ? getEventById(route.eventId) || EVENTS[0]
      : undefined;

  const relatedEvents = useMemo(() => {
    if (!activeEvent) return [];
    return EVENTS.filter(
      (e) => e.category === activeEvent.category && e.id !== activeEvent.id
    ).slice(0, 3);
  }, [activeEvent]);

  const checkoutEvent = checkoutSelection
    ? getEventById(checkoutSelection.eventId)
    : undefined;

  const activeDashboardTab =
    route.page === 'dashboard' ? route.tab || 'bookings' : 'bookings';

  const routeKey =
    route.page === 'event-details'
      ? `event-${route.eventId}`
      : route.page === 'organizer'
        ? `org-${route.organizerId}`
        : route.page === 'dashboard'
          ? `dash-${activeDashboardTab}`
          : route.page;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100">
        <Navbar
          currentPage={route.page}
          dashboardTab={route.page === 'dashboard' ? activeDashboardTab : undefined}
          onNavigate={navigate}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={routeKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {route.page === 'home' && (
                <HomePage
                  events={EVENTS}
                  isFavorite={isFavorite}
                  onToggleFavorite={toggleFavorite}
                  onNavigate={navigate}
                  onSearchToCatalog={handleSearchToCatalog}
                />
              )}

              {route.page === 'events' && (
                <CatalogPage
                  events={EVENTS}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  isFavorite={isFavorite}
                  onToggleFavorite={toggleFavorite}
                  onOpenEvent={(eventId) =>
                    navigate({ page: 'event-details', eventId })
                  }
                />
              )}

              {route.page === 'event-details' && activeEvent && (
                <EventDetailsPage
                  event={activeEvent}
                  relatedEvents={relatedEvents}
                  isFavorite={isFavorite(activeEvent.id)}
                  onToggleFavorite={toggleFavorite}
                  onProceedToCheckout={handleProceedToCheckout}
                  onNavigate={navigate}
                />
              )}

              {route.page === 'checkout' && (
                <CheckoutPage
                  event={checkoutEvent}
                  selection={checkoutSelection}
                  profile={profile}
                  onUpdateSelection={setCheckoutSelection}
                  onConfirmDemoBooking={addDemoBooking}
                  onNavigate={navigate}
                />
              )}

              {route.page === 'dashboard' && (
                <DashboardPage
                  activeTab={activeDashboardTab}
                  onTabChange={(tab) => navigate({ page: 'dashboard', tab })}
                  bookings={bookings}
                  favoriteEvents={favoriteEvents}
                  profile={profile}
                  onRemoveBooking={removeDemoBooking}
                  onToggleFavorite={toggleFavorite}
                  onUpdateProfile={updateProfile}
                  onNavigate={navigate}
                />
              )}

              {route.page === 'organizer' && (
                <OrganizerPage
                  organizer={getOrganizerById(route.organizerId)}
                  events={EVENTS}
                  isFavorite={isFavorite}
                  onToggleFavorite={toggleFavorite}
                  onNavigate={navigate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
