import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ToolsWorkspace } from './components/tools/ToolsWorkspace';
import { CookieBanner } from './components/CookieBanner';
import {
  AboutPage,
  ContactPage,
  CookiesPage,
  FaqPage,
  GuidePage,
  HelpCenterPage,
  LegalNoticePage,
  NotFoundPage,
  PrivacyPage,
  ReportIssuePage,
  SuggestionsPage,
  TermsPage,
} from './components/SecondaryPages';
import type { PageRoute, ToolId } from './types/textilo';

const TOOL_IDS: ToolId[] = ['compteur', 'nettoyeur', 'convertisseur', 'comparateur', 'qrcode'];

function routeToHash(route: PageRoute): string {
  switch (route.type) {
    case 'home':
      return '/';
    case 'tools':
      return `/outils/${route.toolId}`;
    case 'about':
      return '/a-propos';
    case 'contact':
      return '/contact';
    case 'faq':
      return '/faq';
    case 'help':
      return '/centre-aide';
    case 'guide':
      return '/guide';
    case 'suggestions':
      return '/suggestions';
    case 'report':
      return '/signaler-un-probleme';
    case 'privacy':
      return '/confidentialite';
    case 'cookies':
      return '/cookies';
    case 'terms':
      return '/conditions-utilisation';
    case 'legal':
      return '/mentions-legales';
    case 'not-found':
      return route.path;
  }
}
  switch (route.type) {
    case 'home':
      return '#/';
    case 'tools':
      return `#/outils/${route.toolId}`;
    case 'about':
      return '#/a-propos';
    case 'contact':
      return '#/contact';
    case 'faq':
      return '#/faq';
    case 'help':
      return '#/centre-aide';
    case 'guide':
      return '#/guide';
    case 'suggestions':
      return '#/suggestions';
    case 'report':
      return '#/signaler-un-probleme';
    case 'privacy':
      return '#/confidentialite';
    case 'cookies':
      return '#/cookies';
    case 'terms':
      return '#/conditions-utilisation';
    case 'legal':
      return '#/mentions-legales';
    case 'not-found':
      return `#${route.path}`;
  }
}

function parseRouteFromLocation(): PageRoute {
  const rawHash = window.location.hash;
  let path = '/';

  if (rawHash && rawHash.startsWith('#')) {
    path = rawHash.slice(1) || '/';
  } else if (window.location.pathname && window.location.pathname !== '/') {
    path = window.location.pathname;
  }

  const normalized = path.replace(/\/+$/, '') || '/';

  if (normalized === '/') return { type: 'home' };
  if (normalized === '/outils') return { type: 'tools', toolId: 'compteur' };
  if (normalized.startsWith('/outils/')) {
    const slug = normalized.replace('/outils/', '') as ToolId;
    if (TOOL_IDS.includes(slug)) {
      return { type: 'tools', toolId: slug };
    }
    return { type: 'not-found', path: normalized };
  }
  if (normalized === '/a-propos') return { type: 'about' };
  if (normalized === '/contact') return { type: 'contact' };
  if (normalized === '/faq') return { type: 'faq' };
  if (normalized === '/centre-aide') return { type: 'help' };
  if (normalized === '/guide') return { type: 'guide' };
  if (normalized === '/suggestions') return { type: 'suggestions' };
  if (normalized === '/signaler-un-probleme') return { type: 'report' };
  if (normalized === '/confidentialite') return { type: 'privacy' };
  if (normalized === '/cookies') return { type: 'cookies' };
  if (normalized === '/conditions-utilisation') return { type: 'terms' };
  if (normalized === '/mentions-legales') return { type: 'legal' };

  return { type: 'not-found', path: normalized };
}

function getPageTitle(route: PageRoute): string {
  switch (route.type) {
    case 'home':
      return 'TEXTILO – Tous vos outils texte, une seule plateforme gratuite';
    case 'tools': {
      const names: Record<ToolId, string> = {
        compteur: 'Compteur de texte',
        nettoyeur: 'Nettoyeur de texte',
        convertisseur: 'Convertisseur de texte',
        comparateur: 'Comparateur de texte',
        qrcode: 'Générateur de QR Code',
      };
      return `${names[route.toolId]} – TEXTILO`;
    }
    case 'about':
      return 'À propos – TEXTILO';
    case 'contact':
      return 'Contact – TEXTILO';
    case 'faq':
      return 'Foire aux questions – TEXTILO';
    case 'help':
      return 'Centre d’aide – TEXTILO';
    case 'guide':
      return 'Guide d’utilisation – TEXTILO';
    case 'suggestions':
      return 'Suggestions d’amélioration – TEXTILO';
    case 'report':
      return 'Signaler un problème – TEXTILO';
    case 'privacy':
      return 'Politique de confidentialité – TEXTILO';
    case 'cookies':
      return 'Politique relative aux cookies – TEXTILO';
    case 'terms':
      return 'Conditions générales d’utilisation – TEXTILO';
    case 'legal':
      return 'Mentions légales – TEXTILO';
    case 'not-found':
      return 'Page introuvable (404) – TEXTILO';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromLocation());
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  const navigate = (nextRoute: PageRoute) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FF] text-[#151B3D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#151B3D] focus:text-white focus:text-sm"
      >
        Aller au contenu principal
      </a>

      <Header currentRoute={route} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {route.type === 'home' && <HomePage onNavigate={navigate} />}
        {route.type === 'tools' && (
          <ToolsWorkspace activeToolId={route.toolId} onNavigate={navigate} />
        )}
        {route.type === 'about' && <AboutPage onNavigate={navigate} />}
        {route.type === 'contact' && <ContactPage onNavigate={navigate} />}
        {route.type === 'faq' && <FaqPage onNavigate={navigate} />}
        {route.type === 'help' && <HelpCenterPage onNavigate={navigate} />}
        {route.type === 'guide' && <GuidePage onNavigate={navigate} />}
        {route.type === 'suggestions' && <SuggestionsPage onNavigate={navigate} />}
        {route.type === 'report' && <ReportIssuePage onNavigate={navigate} />}
        {route.type === 'privacy' && <PrivacyPage onNavigate={navigate} />}
        {route.type === 'cookies' && (
          <CookiesPage
            onNavigate={navigate}
            onOpenCookieSettings={() => setCookieModalOpen(true)}
          />
        )}
        {route.type === 'terms' && <TermsPage onNavigate={navigate} />}
        {route.type === 'legal' && <LegalNoticePage onNavigate={navigate} />}
        {route.type === 'not-found' && (
          <NotFoundPage unknownPath={route.path} onNavigate={navigate} />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenCookieSettings={() => setCookieModalOpen(true)}
      />

      <CookieBanner
        forceOpen={cookieModalOpen}
        onCloseForceOpen={() => setCookieModalOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
