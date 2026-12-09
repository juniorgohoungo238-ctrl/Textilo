import { useEffect, useState } from 'react';
import { Cookie, Settings2, X } from 'lucide-react';
import type { CookiePreferences, PageRoute } from '../types/textilo';

const COOKIE_STORAGE_KEY = 'textilo_cookie_consent_v1';

interface CookieBannerProps {
  forceOpen: boolean;
  onCloseForceOpen: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function CookieBanner({
  forceOpen,
  onCloseForceOpen,
  onNavigate,
}: CookieBannerProps) {
  const [hasStoredChoice, setHasStoredChoice] = useState(true);
  const [customizeMode, setCustomizeMode] = useState(false);
  const [preferencesAllowed, setPreferencesAllowed] = useState(true);
  const [advertisingAllowed, setAdvertisingAllowed] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!raw) {
        setHasStoredChoice(false);
      } else {
        const parsed = JSON.parse(raw) as CookiePreferences;
        setPreferencesAllowed(Boolean(parsed.preferences));
        setAdvertisingAllowed(Boolean(parsed.advertising));
        setHasStoredChoice(true);
      }
    } catch {
      setHasStoredChoice(false);
    }
  }, []);

  const savePreferences = (prefs: boolean, ads: boolean) => {
    const payload: CookiePreferences = {
      essential: true,
      preferences: prefs,
      advertising: ads,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
    setPreferencesAllowed(prefs);
    setAdvertisingAllowed(ads);
    setHasStoredChoice(true);
    setCustomizeMode(false);
    onCloseForceOpen();
  };

  const isVisible = forceOpen || !hasStoredChoice;
  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-label="Gestion du consentement aux cookies"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-2xl border border-[#151B3D]/15 bg-white shadow-xl p-5 space-y-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-[#4361EE]/10 text-[#4361EE] flex items-center justify-center shrink-0">
            <Cookie className="w-4 h-4" aria-hidden="true" />
          </span>
          <h2 className="text-sm font-bold text-[#151B3D]">Gestion des cookies</h2>
        </div>
        {hasStoredChoice && (
          <button
            type="button"
            onClick={() => {
              setCustomizeMode(false);
              onCloseForceOpen();
            }}
            aria-label="Fermer les préférences cookies"
            className="p-1 text-[#151B3D]/55 hover:text-[#151B3D] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <p className="text-xs text-[#151B3D]/75 leading-relaxed">
        TEXTILO traite vos textes localement dans votre navigateur. Seul le stockage technique
        nécessaire à vos choix est utilisé actuellement ; vous pouvez aussi configurer vos
        préférences pour de futurs services optionnels.{' '}
        <button
          type="button"
          onClick={() => {
            onCloseForceOpen();
            onNavigate({ type: 'cookies' });
          }}
          className="text-[#4361EE] font-medium hover:underline cursor-pointer"
        >
          En savoir plus
        </button>
      </p>

      {(customizeMode || forceOpen) && (
        <div className="space-y-2.5 pt-2 border-t border-[#151B3D]/10 text-xs">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-[#151B3D]">Cookies techniques essentiels</p>
              <p className="text-[#151B3D]/60">Indispensables à la mémorisation de ce choix.</p>
            </div>
            <span className="font-semibold text-emerald-700 shrink-0">Toujours actifs</span>
          </div>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block font-semibold text-[#151B3D]">Préférences d’interface</span>
              <span className="block text-[#151B3D]/60">Mémorise vos options locales.</span>
            </div>
            <input
              type="checkbox"
              checked={preferencesAllowed}
              onChange={(e) => setPreferencesAllowed(e.target.checked)}
              className="h-4 w-4 rounded border-[#151B3D]/30 text-[#4361EE]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block font-semibold text-[#151B3D]">
                Publicité personnalisée (optionnelle)
              </span>
              <span className="block text-[#151B3D]/60">
                Désactivée par défaut tant qu’aucune régie n’est active.
              </span>
            </div>
            <input
              type="checkbox"
              checked={advertisingAllowed}
              onChange={(e) => setAdvertisingAllowed(e.target.checked)}
              className="h-4 w-4 rounded border-[#151B3D]/30 text-[#4361EE]"
            />
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
        {!customizeMode && !forceOpen && (
          <button
            type="button"
            onClick={() => setCustomizeMode(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#151B3D]/75 hover:bg-[#F8F9FF] cursor-pointer"
          >
            <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
            Personnaliser
          </button>
        )}
        <button
          type="button"
          onClick={() => savePreferences(false, false)}
          className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#151B3D]/15 text-[#151B3D] hover:bg-[#F8F9FF] cursor-pointer"
        >
          Refuser
        </button>
        {customizeMode || forceOpen ? (
          <button
            type="button"
            onClick={() => savePreferences(preferencesAllowed, advertisingAllowed)}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#4361EE] hover:bg-[#3451D1] cursor-pointer"
          >
            Enregistrer mes choix
          </button>
        ) : (
          <button
            type="button"
            onClick={() => savePreferences(true, true)}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#151B3D] hover:bg-[#4361EE] transition-colors cursor-pointer"
          >
            Accepter
          </button>
        )}
      </div>
    </div>
  );
}
