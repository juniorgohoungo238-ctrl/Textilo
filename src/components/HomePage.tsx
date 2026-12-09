import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Search, ShieldCheck, X } from 'lucide-react';
import { ADVANTAGES, FAQ_ITEMS, TOOLS, USAGE_STEPS } from '../data/content';
import type { PageRoute } from '../types/textilo';
import { ToolIcon } from './tools/ToolIcon';
import { AdSlot } from './AdSlot';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_textilo_editorial_1796753177155.jpg';

export function HomePage({ onNavigate }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTools = useMemo(() => {
    if (!normalizedQuery) return TOOLS;
    return TOOLS.filter((tool) => {
      const haystack = [
        tool.name,
        tool.category,
        tool.tagline,
        tool.description,
        ...tool.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const previewFaqs = FAQ_ITEMS.slice(0, 5);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#151B3D]/10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#4361EE]">
                TEXTILO · Boîte à outils texte gratuite et sans inscription
              </p>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#151B3D] leading-[1.1] text-balance">
                Tous vos outils, une seule plateforme.
              </h1>

              <p className="text-base sm:text-lg text-[#151B3D]/75 leading-relaxed max-w-xl">
                Manipulez, nettoyez, analysez, comparez vos textes et créez des QR codes en
                quelques secondes. Tous les traitements s’effectuent directement dans votre
                navigateur, sur ordinateur comme sur mobile.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-xl">
                <label htmlFor="home-tool-search" className="sr-only">
                  Rechercher un outil sur TEXTILO
                </label>
                <div className="relative flex items-center">
                  <Search
                    className="w-4 h-4 text-[#151B3D]/45 absolute left-4 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="home-tool-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un outil (ex : compteur, espaces, majuscules, QR code...)"
                    className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF] pl-11 pr-10 py-3.5 text-sm text-[#151B3D] placeholder:text-[#151B3D]/45 focus:border-[#4361EE] focus:bg-white focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Effacer la recherche"
                      className="absolute right-3 p-1 text-[#151B3D]/50 hover:text-[#151B3D] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {normalizedQuery && (
                  <div className="mt-2 rounded-xl border border-[#151B3D]/15 bg-white shadow-lg overflow-hidden divide-y divide-[#151B3D]/10">
                    {filteredTools.length === 0 ? (
                      <p className="px-4 py-3 text-sm text-[#151B3D]/65">
                        Aucun outil trouvé pour « {searchQuery} ».
                      </p>
                    ) : (
                      filteredTools.map((tool) => (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => onNavigate({ type: 'tools', toolId: tool.id })}
                          className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#F8F9FF] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-8 h-8 rounded-lg bg-[#4361EE]/10 text-[#4361EE] flex items-center justify-center shrink-0">
                              <ToolIcon toolId={tool.id} className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#151B3D] truncate">
                                {tool.name}
                              </p>
                              <p className="text-xs text-[#151B3D]/60 truncate">{tool.tagline}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#4361EE] shrink-0" aria-hidden="true" />
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'tools', toolId: 'compteur' })}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4361EE] to-[#7209B7] hover:opacity-95 shadow-sm transition-opacity whitespace-nowrap cursor-pointer"
                >
                  <span>Ouvrir les outils</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'guide' })}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-[#151B3D] border border-[#151B3D]/15 bg-white hover:bg-[#F8F9FF] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Guide d’utilisation
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="relative w-full min-h-[260px] lg:h-full rounded-2xl overflow-hidden border border-[#151B3D]/10 bg-[#151B3D]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Espace de travail éditorial et outils typographiques TEXTILO"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#151B3D] via-[#4361EE]/40 to-[#7209B7]/50 flex flex-col items-center justify-center p-8 text-center text-white">
                    <ShieldCheck className="w-12 h-12 text-[#4CC9F0] mb-3" aria-hidden="true" />
                    <p className="font-display text-xl font-bold">TEXTILO</p>
                    <p className="text-sm text-white/75 mt-1">
                      Cinq outils de traitement de texte dans votre navigateur
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#151B3D]/85 via-[#151B3D]/20 to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <p className="text-xs font-medium text-[#4CC9F0]">
                      5 utilitaires essentiels · Zéro compte requis
                    </p>
                    <p className="text-sm font-medium text-white/95">
                      Compteur, nettoyeur, convertisseur, comparateur et QR code prêts à l’emploi.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Tools Grid */}
      <section id="outils-section" className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#4361EE]">Cinq outils dédiés</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#151B3D] text-balance">
                Tout ce dont vous avez besoin pour vos textes
              </h2>
            </div>
            {normalizedQuery && (
              <p className="text-sm text-[#151B3D]/70">
                Filtré sur « {searchQuery} » ·{' '}
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[#4361EE] font-medium hover:underline cursor-pointer"
                >
                  Tout afficher
                </button>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool, index) => {
              const isLead = index === 0 && filteredTools.length === 5;
              return (
                <article
                  key={tool.id}
                  className={`bg-white rounded-2xl border border-[#151B3D]/10 p-6 flex flex-col justify-between gap-6 hover:border-[#4361EE]/40 transition-colors ${
                    isLead ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-11 h-11 rounded-xl bg-[#4361EE]/10 text-[#4361EE] flex items-center justify-center shrink-0">
                        <ToolIcon toolId={tool.id} className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-medium text-[#151B3D]/55">
                        {tool.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-[#151B3D]">{tool.name}</h3>
                      <p className="text-sm text-[#151B3D]/70 leading-relaxed">
                        {tool.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-1 text-xs text-[#151B3D]/75">
                      {tool.features.map((feat) => (
                        <li key={feat} className="flex items-baseline gap-2">
                          <span className="text-[#4361EE] font-bold" aria-hidden="true">
                            ·
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'tools', toolId: tool.id })}
                    className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-[#151B3D] bg-[#F8F9FF] hover:bg-[#151B3D] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Utiliser {tool.shortName.toLowerCase()}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              );
            })}

            {/* Card 6: Complete Suite Overview CTA */}
            <article className="rounded-2xl bg-[#151B3D] text-white p-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#4CC9F0]">Espace unifié</p>
                <h3 className="text-lg font-bold">Naviguez d’un outil à l’autre</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Nettoyez un document, comptez ses mots, ajustez la casse puis comparez deux
                  versions sans changer de site.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'tools', toolId: 'compteur' })}
                className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-[#151B3D] bg-[#4CC9F0] hover:bg-white transition-colors cursor-pointer"
              >
                <span>Ouvrir l’espace outils</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSlot slotId="textilo-home-middle" format="horizontal" />
      </div>

      {/* Advantages Section */}
      <section className="py-14 sm:py-20 bg-white border-y border-[#151B3D]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-[#7209B7]">Engagements TEXTILO</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#151B3D] text-balance">
              Conçu pour la rapidité, la clarté et la confidentialité
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ADVANTAGES.map((adv) => (
              <div key={adv.number} className="space-y-2.5">
                <p className="text-sm font-mono font-semibold text-[#4361EE] tabular-nums">
                  {adv.number}.
                </p>
                <h3 className="text-base font-bold text-[#151B3D]">{adv.title}</h3>
                <p className="text-sm text-[#151B3D]/70 leading-relaxed">{adv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to use TEXTILO */}
      <section className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#4361EE]">Mode d’emploi</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#151B3D] text-balance">
                Comment utiliser la plateforme en trois étapes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'guide' })}
              className="text-sm font-semibold text-[#4361EE] hover:underline whitespace-nowrap cursor-pointer"
            >
              Consulter le guide complet
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {USAGE_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 space-y-3"
              >
                <span className="inline-block text-sm font-mono font-bold text-[#7209B7] tabular-nums">
                  Étape {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#151B3D]">{item.title}</h3>
                <p className="text-sm text-[#151B3D]/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-14 sm:py-20 bg-white border-t border-[#151B3D]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#4361EE]">Questions fréquentes</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#151B3D]">
                Réponses rapides sur TEXTILO
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'faq' })}
              className="text-sm font-semibold text-[#4361EE] hover:underline whitespace-nowrap cursor-pointer"
            >
              Voir toutes les questions ({FAQ_ITEMS.length})
            </button>
          </div>

          <div className="divide-y divide-[#151B3D]/10 border-y border-[#151B3D]/10">
            {previewFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#151B3D]">{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#151B3D]/55 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#4361EE]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[#151B3D]/75 leading-relaxed pr-6">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#151B3D] via-[#273377] to-[#4361EE] p-8 sm:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Prêt à traiter vos textes sans perte de temps ?
              </h2>
              <p className="text-sm sm:text-base text-white/80">
                Accédez immédiatement aux cinq outils gratuits de TEXTILO directement depuis votre
                navigateur.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'tools', toolId: 'compteur' })}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-white text-[#151B3D] hover:bg-[#4CC9F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Commencer maintenant</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
