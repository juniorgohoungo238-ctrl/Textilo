import type { PageRoute } from '../types/textilo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const linkClass =
    'text-sm text-white/70 hover:text-[#4CC9F0] transition-colors text-left cursor-pointer';

  return (
    <footer className="bg-[#151B3D] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Colonne 1 : TEXTILO */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold tracking-wide text-white">TEXTILO</h2>
            <p className="text-xs leading-relaxed text-white/65">
              Tous vos outils, une seule plateforme. Manipulation, nettoyage, comparaison de
              textes et génération de QR codes gratuits dans votre navigateur.
            </p>
            <ul className="space-y-2.5 pt-1">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'about' })}
                  className={linkClass}
                >
                  À propos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'about' })}
                  className={linkClass}
                >
                  Notre mission
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'tools', toolId: 'compteur' })}
                  className={linkClass}
                >
                  Nos outils
                </button>
              </li>
            </ul>
          </div>

          {/* Colonne 2 : OUTILS */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold tracking-wide text-white">OUTILS</h2>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'tools', toolId: 'compteur' })}
                  className={linkClass}
                >
                  Compteur de texte
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'tools', toolId: 'nettoyeur' })}
                  className={linkClass}
                >
                  Nettoyeur de texte
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'tools', toolId: 'convertisseur' })}
                  className={linkClass}
                >
                  Convertisseur
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'tools', toolId: 'comparateur' })}
                  className={linkClass}
                >
                  Comparateur
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'tools', toolId: 'qrcode' })}
                  className={linkClass}
                >
                  Générateur de QR code
                </button>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : ASSISTANCE */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold tracking-wide text-white">ASSISTANCE</h2>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'faq' })}
                  className={linkClass}
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'help' })}
                  className={linkClass}
                >
                  Centre d’aide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'guide' })}
                  className={linkClass}
                >
                  Guide d’utilisation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'contact' })}
                  className={linkClass}
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'suggestions' })}
                  className={linkClass}
                >
                  Suggestions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'report' })}
                  className={linkClass}
                >
                  Signaler un problème
                </button>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : INFORMATIONS LÉGALES */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold tracking-wide text-white">INFORMATIONS LÉGALES</h2>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'legal' })}
                  className={linkClass}
                >
                  Mentions légales
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'privacy' })}
                  className={linkClass}
                >
                  Politique de confidentialité
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'cookies' })}
                  className={linkClass}
                >
                  Politique relative aux cookies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'terms' })}
                  className={linkClass}
                >
                  Conditions générales d’utilisation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="text-sm text-[#4CC9F0] hover:underline transition-colors text-left cursor-pointer"
                >
                  Gérer mes choix cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>© {currentYear} TEXTILO. Tous droits réservés.</p>
          <p>Traitement des textes effectué localement dans votre navigateur.</p>
        </div>
      </div>
    </footer>
  );
}
