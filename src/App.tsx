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

const TOOL_IDS: ToolId[] = [
  'compteur',
  'nettoyeur',
  'convertisseur',
  'comparateur',
  'qrcode',
];

function routeToPath(route: PageRoute): string {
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

function parseRouteFromLocation(): PageRoute {
  const path = window.location.pathname || '/';
  const normalized = path.replace(/\/+$/, '') || '/';

  if (normalized === '/') return { type: 'home' };
  if (normalized === '/outils') {
    return { type: 'tools', toolId: 'compteur' };
  }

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
        qrcode: 'G
