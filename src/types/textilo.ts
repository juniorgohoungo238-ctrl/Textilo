export type ToolId =
  | 'compteur'
  | 'nettoyeur'
  | 'convertisseur'
  | 'comparateur'
  | 'qrcode';

export type PageRoute =
  | { type: 'home' }
  | { type: 'tools'; toolId: ToolId }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'faq' }
  | { type: 'help' }
  | { type: 'guide' }
  | { type: 'suggestions' }
  | { type: 'report' }
  | { type: 'privacy' }
  | { type: 'cookies' }
  | { type: 'terms' }
  | { type: 'legal' }
  | { type: 'not-found'; path: string };

export interface ToolDefinition {
  id: ToolId;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  keywords: string[];
  features: string[];
}

export interface TextStats {
  words: number;
  charsWithSpaces: number;
  charsWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingTimeLabel: string;
}

export interface CleanOptions {
  trimLines: boolean;
  collapseSpaces: boolean;
  removeEmptyLines: boolean;
  normalizeParagraphs: boolean;
  replaceTabsAndNbsp: boolean;
}

export type CaseConversionMode =
  | 'uppercase'
  | 'lowercase'
  | 'first-letter'
  | 'sentence-case'
  | 'title-case'
  | 'toggle-case';

export type DiffType = 'equal' | 'add' | 'remove';

export interface DiffSegment {
  type: DiffType;
  value: string;
  lineNumberA?: number;
  lineNumberB?: number;
}

export interface DiffResult {
  lineSegments: DiffSegment[];
  wordSegments: DiffSegment[];
  addedLines: number;
  removedLines: number;
  unchangedLines: number;
  addedWords: number;
  removedWords: number;
  similarityPercent: number;
}

export interface LocalFormSubmission {
  id: string;
  formType: 'contact' | 'suggestion' | 'report';
  createdAt: string;
  name: string;
  email: string;
  subject: string;
  category?: string;
  message: string;
  pageOrTool?: string;
}

export interface CookiePreferences {
  essential: true;
  preferences: boolean;
  advertising: boolean;
  updatedAt: string;
}
