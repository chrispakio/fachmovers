import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './lib/firebase';
import type {
  PropertySize,
  QuoteBreakdown,
  QuoteInput,
  SavedQuote,
  ServiceType,
} from './types/moving';
import { getServiceBySlug } from './data/servicesData';
import { getGeoPageBySlug } from './data/geoPagesData';
import { getBlogArticleBySlug, getBlogCategoryBySlug } from './data/blogData';
import { updatePageMeta } from './lib/seo';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { QuoteCalculator } from './components/QuoteCalculator';
import { BookingFlow } from './components/BookingFlow';
import { CustomerDashboard } from './components/CustomerDashboard';
import { ServicesPage } from './components/ServicesPage';
import { PricingPage } from './components/PricingPage';
import { AboutPage, ContactPage } from './components/CompanyPages';
import { BlogPages } from './components/BlogPages';
import { GeoLandingView } from './components/GeoLandingView';
import { SiteFooter } from './components/SiteFooter';

const DEFAULT_QUOTE_INPUT: QuoteInput = {
  serviceType: 'residential',
  propertySize: '2_bedroom',
  originCity: 'Nairobi',
  originArea: 'Westlands',
  destinationCity: 'Nairobi',
  destinationArea: 'Kilimani',
  originFloor: 2,
  destinationFloor: 1,
  hasElevatorOrigin: true,
  hasElevatorDest: false,
  packingTier: 'white_glove',
  storageDays: 0,
  extraServices: ['furniture_assembly'],
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  const [quoteInput, setQuoteInput] = useState<QuoteInput>(DEFAULT_QUOTE_INPUT);
  const [bookingSeedInput, setBookingSeedInput] = useState<QuoteInput>(DEFAULT_QUOTE_INPUT);
  const [sourceQuoteId, setSourceQuoteId] = useState<string | null>(null);
  const [sourceQuoteRef, setSourceQuoteRef] = useState<string | null>(null);
  const [highlightBookingRef, setHighlightBookingRef] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((rawPath: string) => {
    const clean = normalizePath(rawPath);
    if (clean === '/book') {
      setSourceQuoteId(null);
      setSourceQuoteRef(null);
    }
    if (window.location.pathname !== clean) {
      window.history.pushState({}, '', clean);
    }
    setCurrentPath(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Update SEO document title, meta description & canonical URL dynamically
  useEffect(() => {
    if (currentPath === '/') {
      updatePageMeta(
        'Best Movers in Kenya, Instant Quotes & Booking',
        'Trusted residential, corporate, and long-distance movers across Nairobi, Mombasa, Kitengela, and Kenya. Get instant KES quotes, book online, and track your move.',
        '/'
      );
      return;
    }
    if (currentPath === '/services') {
      updatePageMeta(
        'Moving & Relocation Services Across Kenya',
        'Explore residential moving, corporate office relocation, furniture transportation, packing, and inter-county freight services across Kenya.',
        '/services'
      );
      return;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const svc = getServiceBySlug(slug);
      if (svc) {
        updatePageMeta(svc.title, svc.summary, currentPath);
        return;
      }
    }
    if (currentPath === '/pricing') {
      updatePageMeta(
        'Moving Prices & Transparent KES Rate Card',
        'View transparent Kenyan house and office moving rates, packing packages, and inter-county highway estimates.',
        '/pricing'
      );
      return;
    }
    if (currentPath === '/quote') {
      updatePageMeta(
        'Instant Moving Quote Calculator',
        'Calculate an itemized Kenyan Shilling moving quote based on home size, highway distance, floor access, and packing level.',
        '/quote'
      );
      return;
    }
    if (currentPath === '/book') {
      updatePageMeta(
        'Book a Move Online',
        'Reserve your moving crew, arrival window, and itemized inventory checklist online with Fach Movers.',
        '/book'
      );
      return;
    }
    if (currentPath === '/dashboard') {
      updatePageMeta(
        'Customer Dashboard & Move Tracker',
        'Track your live move status, assigned truck plate, saved quotes, and room-by-room packing checklist.',
        '/dashboard'
      );
      return;
    }
    if (currentPath === '/about') {
      updatePageMeta(
        'About Fach Movers & Logistics Ltd',
        'Learn about our Nairobi Westlands, Embakasi, Mombasa, and Kitengela hubs, vetted crews, and enclosed fleet standards.',
        '/about'
      );
      return;
    }
    if (currentPath === '/contact') {
      updatePageMeta(
        'Contact Our Dispatch Desk',
        'Reach Fach Movers & Logistics Ltd at +254 704 440 831 or info@fachmovers.com for site surveys and bookings.',
        '/contact'
      );
      return;
    }
    if (currentPath === '/blog') {
      updatePageMeta(
        'Relocation Guides & Kenyan Moving Tips',
        'Read 20 practical guides covering Kenyan moving costs, Nairobi estate checklists, and Nairobi–Mombasa relocations.',
        '/blog'
      );
      return;
    }
    if (currentPath.startsWith('/blog/category/')) {
      const catSlug = currentPath.replace('/blog/category/', '');
      const cat = getBlogCategoryBySlug(catSlug);
      if (cat) {
        updatePageMeta(`${cat.name} Guides`, cat.description, currentPath);
        return;
      }
    }
    if (currentPath.startsWith('/blog/')) {
      const artSlug = currentPath.replace('/blog/', '');
      const art = getBlogArticleBySlug(artSlug);
      if (art) {
        updatePageMeta(art.title, art.excerpt, currentPath);
        return;
      }
    }
    const geo = getGeoPageBySlug(currentPath.slice(1));
    if (geo) {
      updatePageMeta(geo.title, geo.metaDescription, currentPath);
    }
  }, [currentPath]);

  const handleSelectServiceAndQuote = (serviceType: ServiceType) => {
    const nextSize: PropertySize =
      serviceType === 'corporate'
        ? 'small_office'
        : serviceType === 'long_distance'
          ? '3_bedroom'
          : '2_bedroom';

    const nextDestCity =
      serviceType === 'long_distance' && quoteInput.originCity === quoteInput.destinationCity
        ? 'Mombasa'
        : quoteInput.destinationCity;

    setQuoteInput((prev) => ({
      ...prev,
      serviceType,
      propertySize: nextSize,
      destinationCity: nextDestCity,
      destinationArea: nextDestCity === 'Mombasa' ? 'Nyali' : prev.destinationArea,
    }));

    if (currentPath !== '/') {
      navigateTo('/quote');
      return;
    }

    setTimeout(() => {
      const el = document.getElementById('quote-calculator');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleProceedToBooking = (input: QuoteInput, _breakdown: QuoteBreakdown) => {
    setBookingSeedInput(input);
    setSourceQuoteId(null);
    setSourceQuoteRef(null);
    navigateTo('/book');
  };

  const handleConvertQuoteToBooking = (quote: SavedQuote) => {
    setBookingSeedInput({
      serviceType: quote.serviceType,
      propertySize: quote.propertySize,
      originCity: quote.originCity,
      originArea: quote.originArea,
      destinationCity: quote.destinationCity,
      destinationArea: quote.destinationArea,
      originFloor: quote.originFloor,
      destinationFloor: quote.destinationFloor,
      hasElevatorOrigin: quote.hasElevatorOrigin,
      hasElevatorDest: quote.hasElevatorDest,
      packingTier: quote.packingTier,
      storageDays: quote.storageDays,
      extraServices: quote.extraServices,
    });
    setSourceQuoteId(quote.id);
    setSourceQuoteRef(quote.referenceCode);
    navigateTo('/book');
  };

  const handleBookingComplete = (bookingRef: string) => {
    setHighlightBookingRef(bookingRef);
    navigateTo('/dashboard');
  };

  // Resolve active view from currentPath
  const renderMainContent = () => {
    if (currentPath === '/services') {
      return (
        <ServicesPage
          onNavigatePath={navigateTo}
          onStartQuoteForService={(svc, size) => {
            setQuoteInput((prev) => ({ ...prev, serviceType: svc, propertySize: size }));
            navigateTo('/quote');
          }}
          onBookService={(svc, size) => {
            const seeded = { ...quoteInput, serviceType: svc, propertySize: size };
            setBookingSeedInput(seeded);
            navigateTo('/book');
          }}
        />
      );
    }

    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      return (
        <ServicesPage
          serviceSlug={slug}
          onNavigatePath={navigateTo}
          onStartQuoteForService={(svc, size) => {
            setQuoteInput((prev) => ({ ...prev, serviceType: svc, propertySize: size }));
            navigateTo('/quote');
          }}
          onBookService={(svc, size) => {
            const seeded = { ...quoteInput, serviceType: svc, propertySize: size };
            setBookingSeedInput(seeded);
            navigateTo('/book');
          }}
        />
      );
    }

    if (currentPath === '/pricing') {
      return (
        <PricingPage
          onOpenCalculator={(size, svc) => {
            setQuoteInput((prev) => ({
              ...prev,
              propertySize: size || prev.propertySize,
              serviceType: svc || prev.serviceType,
            }));
            navigateTo('/quote');
          }}
          onBookDirect={(size, svc) => {
            const seeded: QuoteInput = {
              ...quoteInput,
              propertySize: size || quoteInput.propertySize,
              serviceType: svc || quoteInput.serviceType,
            };
            setBookingSeedInput(seeded);
            navigateTo('/book');
          }}
        />
      );
    }

    if (currentPath === '/quote') {
      return (
        <QuoteCalculator
          quoteInput={quoteInput}
          onChangeQuoteInput={setQuoteInput}
          user={user}
          onProceedToBooking={handleProceedToBooking}
          onOpenDashboardQuotes={() => navigateTo('/dashboard')}
        />
      );
    }

    if (currentPath === '/book') {
      return (
        <BookingFlow
          initialQuoteInput={bookingSeedInput}
          sourceQuoteId={sourceQuoteId}
          sourceQuoteRef={sourceQuoteRef}
          user={user}
          onBackToHome={() => navigateTo('/')}
          onBookingComplete={handleBookingComplete}
        />
      );
    }

    if (currentPath === '/dashboard') {
      return (
        <CustomerDashboard
          user={user}
          authReady={authReady}
          onStartNewBooking={() => {
            setBookingSeedInput(quoteInput);
            navigateTo('/book');
          }}
          onConvertQuoteToBooking={handleConvertQuoteToBooking}
          onOpenCalculator={() => navigateTo('/quote')}
          initialHighlightRef={highlightBookingRef}
        />
      );
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigatePath={navigateTo} />;
    }

    if (currentPath === '/contact') {
      return <ContactPage onNavigatePath={navigateTo} />;
    }

    if (currentPath === '/blog') {
      return <BlogPages onNavigatePath={navigateTo} />;
    }

    if (currentPath.startsWith('/blog/category/')) {
      const catSlug = currentPath.replace('/blog/category/', '');
      return <BlogPages categorySlug={catSlug} onNavigatePath={navigateTo} />;
    }

    if (currentPath.startsWith('/blog/')) {
      const artSlug = currentPath.replace('/blog/', '');
      return <BlogPages articleSlug={artSlug} onNavigatePath={navigateTo} />;
    }

    const geoMatch = getGeoPageBySlug(currentPath.slice(1));
    if (geoMatch) {
      return (
        <GeoLandingView
          page={geoMatch}
          onStartQuote={(preset) => {
            setQuoteInput((prev) => ({ ...prev, ...preset }));
            navigateTo('/quote');
          }}
          onBookNow={(preset) => {
            setBookingSeedInput({ ...quoteInput, ...preset });
            navigateTo('/book');
          }}
          onNavigatePath={navigateTo}
        />
      );
    }

    return (
      <LandingPage
        quoteInput={quoteInput}
        onChangeQuoteInput={setQuoteInput}
        user={user}
        onProceedToBooking={handleProceedToBooking}
        onOpenDashboard={() => navigateTo('/dashboard')}
        onSelectServiceAndQuote={handleSelectServiceAndQuote}
        onNavigatePath={navigateTo}
      />
    );
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar
          currentPath={currentPath}
          user={user}
          onNavigatePath={navigateTo}
        />

        <div className="flex-1">{renderMainContent()}</div>

        {currentPath !== '/dashboard' && (
          <SiteFooter onNavigatePath={navigateTo} />
        )}
      </div>
    </ErrorBoundary>
  );
}
