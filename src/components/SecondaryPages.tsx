import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  HelpCircle,
  Search,
} from 'lucide-react';
import { FAQ_ITEMS, TOOLS } from '../data/content';
import type { PageRoute } from '../types/textilo';
import { InteractiveForm } from './InteractiveForm';
import { ToolIcon } from './tools/ToolIcon';

interface PageLayoutProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  onNavigate: (route: PageRoute) => void;
  children: React.ReactNode;
}

function PageLayout({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  onNavigate,
  children,
}: PageLayoutProps) {
  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-[#151B3D]/60">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="hover:text-[#4361EE] transition-colors cursor-pointer"
          >
            Accueil
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#151B3D] truncate">{breadcrumb}</span>
        </nav>

        <header className="space-y-3 pb-6 border-b border-[#151B3D]/10">
          <p className="text-xs font-semibold text-[#4361EE]">{eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#151B3D] text-balance">
            {title}
          </h1>
          <p className="text-base text-[#151B3D]/75 leading-relaxed">{subtitle}</p>
        </header>

        <div className="space-y-8">{children}</div>
      </div>
    </section>
  );
}

/* 1. À propos */
export function AboutPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <PageLayout
      breadcrumb="À propos"
      eyebrow="Présentation de la plateforme"
      title="À propos de TEXTILO"
      subtitle="Tous vos outils, une seule plateforme : un espace numérique gratuit pensé pour travailler vos textes avec simplicité et précision."
      onNavigate={onNavigate}
    >
      <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 sm:p-8 space-y-5 text-sm sm:text-base text-[#151B3D]/80 leading-relaxed">
        <h2 id="mission" className="text-xl font-bold text-[#151B3D]">
          Notre mission
        </h2>
        <p>
          Au quotidien, étudiants, rédacteurs, créateurs de contenu, entrepreneurs et professionnels
          perdent un temps précieux à jongler entre plusieurs sites encombrés pour compter des
          mots, retirer des espaces parasites issus d’un PDF, uniformiser la casse d’un titre ou
          comparer deux versions d’un texte.
        </p>
        <p>
          TEXTILO rassemble ces cinq opérations essentielles au sein d’une interface claire, rapide
          et entièrement gratuite, accessible sans création de compte ni installation logicielle.
        </p>

        <h2 className="text-xl font-bold text-[#151B3D] pt-2">
          Fonctionnement local dans votre navigateur
        </h2>
        <p>
          Les algorithmes d’analyse, de nettoyage, de transformation, de comparaison et de
          génération de QR code s’exécutent directement sur votre appareil via les capacités
          standard de votre navigateur web. Vos textes restent sous votre contrôle immédiat et ne
          sont pas transmis vers une base de données distante.
        </p>
      </div>

      <div className="bg-[#151B3D] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold">Découvrir les cinq outils</h3>
          <p className="text-sm text-white/75">
            Testez dès maintenant le compteur, le nettoyeur, le convertisseur, le comparateur ou le
            générateur de QR code.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'tools', toolId: 'compteur' })}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#4CC9F0] text-[#151B3D] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Ouvrir les outils</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </PageLayout>
  );
}

/* 2. Contact */
export function ContactPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <PageLayout
      breadcrumb="Contact"
      eyebrow="Écrire à l'équipe éditoriale"
      title="Contact"
      subtitle="Utilisez ce formulaire pour préparer un message structuré concernant l’utilisation de TEXTILO."
      onNavigate={onNavigate}
    >
      <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 sm:p-8 space-y-4">
  <h2 className="text-xl font-bold text-[#151B3D]">Nous écrire</h2>
  <p className="text-[#151B3D]/75 leading-relaxed">
    Pour toute question, suggestion ou signalement, écrivez-nous par e-mail.
  </p>
  <a
    href="mailto:Textilocontact@gmail.com"
    className="inline-flex items-center px-5 py-3 rounded-xl text-sm font-semibold bg-[#151B3D] text-white"
  >
    Textilocontact@gmail.com
  </a>
</div>
      {/*<InteractiveForm
        formType="contact"
        title="Préparer un message de contact"
        submitLabel="Valider et enregistrer localement"
        subjectPlaceholder="Ex : Question sur l'utilisation du comparateur"
        messagePlaceholder="Décrivez votre demande de manière claire et précise..."
        categories={['Question générale', 'Utilisation des outils', 'Partenariat / Éditorial', 'Autre']}
      />*/}
    </PageLayout>
  );
}

/* 3. FAQ */
export function FaqPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<'Toutes' | 'Général' | 'Outils' | 'Confidentialité'>('Toutes');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = selectedCat === 'Toutes' || item.category === selectedCat;
      const textOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [query, selectedCat]);

  return (
    <PageLayout
      breadcrumb="FAQ"
      eyebrow="Questions fréquentes"
      title="Foire aux questions"
      subtitle="Des réponses claires et honnêtes sur le fonctionnement réel de TEXTILO, la gratuité et la confidentialité."
      onNavigate={onNavigate}
    >
      <div className="space-y-4">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#151B3D]/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une question (ex : compte, gratuit, QR code, données)..."
            className="w-full rounded-xl border border-[#151B3D]/15 bg-white pl-11 pr-4 py-3 text-sm text-[#151B3D] focus:border-[#4361EE] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['Toutes', 'Général', 'Outils', 'Confidentialité'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedCat === cat
                  ? 'bg-[#151B3D] text-white'
                  : 'bg-white border border-[#151B3D]/10 text-[#151B3D]/75 hover:border-[#4361EE]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#151B3D]/10 divide-y divide-[#151B3D]/10 px-5 sm:px-6">
        {filtered.length === 0 ? (
          <p className="py-8 text-sm text-[#151B3D]/65 text-center">
            Aucune question ne correspond à votre recherche.
          </p>
        ) : (
          filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer"
                >
                  <div>
                    <span className="block text-xs text-[#4361EE] font-medium mb-0.5">
                      {item.category}
                    </span>
                    <span className="text-base font-semibold text-[#151B3D]">{item.question}</span>
                  </div>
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
          })
        )}
      </div>

      <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#151B3D]/80">
          Vous n’avez pas trouvé la réponse attendue ? Consultez le centre d’aide ou signalez un
          problème.
        </p>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'help' })}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#151B3D]/15 text-[#151B3D] hover:bg-[#F8F9FF] cursor-pointer"
          >
            Centre d’aide
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'report' })}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#4361EE] text-white hover:bg-[#3451D1] cursor-pointer"
          >
            Signaler un problème
          </button>
        </div>
      </div>
    </PageLayout>
  );
}

/* 4. Centre d'aide */
export function HelpCenterPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const topics = [
    {
      title: 'Démarrer avec les cinq outils',
      desc: 'Accédez à chaque module sans compte et comprenez les actions Copier, Effacer, Réinitialiser et Télécharger.',
      actionLabel: 'Voir le guide complet',
      route: { type: 'guide' } as PageRoute,
    },
    {
      title: 'Le comptage de mots diffère légèrement de Word ou Google Docs',
      desc: 'Chaque logiciel gère différemment les traits d’union et les apostrophes françaises. TEXTILO considère les mots composés apostrophés ou liés de façon cohérente pour un décompte fidèle.',
      actionLabel: 'Tester le compteur',
      route: { type: 'tools', toolId: 'compteur' } as PageRoute,
    },
    {
      title: 'Mon QR code ne se scanne pas bien sur papier',
      desc: 'Augmentez le niveau de tolérance aux erreurs vers « Élevée » ou « Maximale », gardez un fort contraste (Bleu nuit ou Noir sur fond blanc) et exportez en 512 px ou 1024 px.',
      actionLabel: 'Ouvrir le générateur QR',
      route: { type: 'tools', toolId: 'qrcode' } as PageRoute,
    },
    {
      title: 'Rencontre d’un dysfonctionnement d’affichage',
      desc: 'Précisez votre navigateur (Chrome, Safari, Firefox, Android), la taille d’écran et l’outil concerné via notre formulaire dédié.',
      actionLabel: 'Signaler un problème',
      route: { type: 'report' } as PageRoute,
    },
  ];

  return (
    <PageLayout
      breadcrumb="Centre d’aide"
      eyebrow="Assistance utilisateurs"
      title="Centre d’aide"
      subtitle="Conseils pratiques, solutions aux situations courantes et liens directs vers les ressources de TEXTILO."
      onNavigate={onNavigate}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {topics.map((topic) => (
          <div
            key={topic.title}
            className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <HelpCircle className="w-5 h-5 text-[#4361EE]" aria-hidden="true" />
              <h2 className="text-base font-bold text-[#151B3D]">{topic.title}</h2>
              <p className="text-sm text-[#151B3D]/75 leading-relaxed">{topic.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(topic.route)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4361EE] hover:underline cursor-pointer"
            >
              <span>{topic.actionLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-[#151B3D]">Une idée pour améliorer TEXTILO ?</h2>
          <p className="text-sm text-[#151B3D]/70">
            Proposez une nouvelle option ou amélioration via la page Suggestions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'suggestions' })}
          className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#151B3D] text-white hover:bg-[#4361EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Faire une suggestion
        </button>
      </div>
    </PageLayout>
  );
}

/* 5. Guide d'utilisation */
export function GuidePage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const guides = [
    {
      toolId: 'compteur' as const,
      steps: [
        'Ouvrez le Compteur de texte depuis le menu ou l’accueil.',
        'Collez ou tapez votre texte dans la grande zone d’édition.',
        'Consultez en temps réel les six compteurs : mots, caractères avec/sans espaces, phrases, paragraphes et temps de lecture.',
        'Cliquez sur « Copier les résultats » pour récupérer le bilan complet.',
      ],
    },
    {
      toolId: 'nettoyeur' as const,
      steps: [
        'Collez un texte brut issu d’un PDF, d’un e-mail ou d’un site web.',
        'Cochez ou décochez les règles de nettoyage souhaitées (espaces de début/fin, espaces multiples, lignes vides, paragraphes).',
        'Vérifiez le rendu nettoyé dans le panneau de droite puis cliquez sur « Copier le résultat ».',
      ],
    },
    {
      toolId: 'convertisseur' as const,
      steps: [
        'Sélectionnez le format cible : MAJUSCULES, minuscules, Première lettre, Chaque Mot En Majuscule ou Majuscule par phrase.',
        'Collez votre texte dans la zone de gauche.',
        'Récupérez immédiatement le texte transformé à droite via le bouton « Copier le résultat ».',
      ],
    },
    {
      toolId: 'comparateur' as const,
      steps: [
        'Collez la version de référence à gauche (Version A) et la version modifiée à droite (Version B).',
        'Choisissez la vue « Différences par mot » pour repérer chaque mot changé, ou « Différences par ligne » pour les documents structurés.',
        'Identifiez les suppressions (- en rouge) et les ajouts (+ en vert), puis copiez le comparatif si besoin.',
      ],
    },
    {
      toolId: 'qrcode' as const,
      steps: [
        'Entrez un lien URL complet (https://...) ou n’importe quel texte court.',
        'Choisissez la couleur, la résolution d’export (256, 512 ou 1024 px) et la tolérance aux erreurs.',
        'Cliquez sur « Télécharger en PNG » pour enregistrer l’image prête à imprimer ou partager.',
      ],
    },
  ];

  return (
    <PageLayout
      breadcrumb="Guide d’utilisation"
      eyebrow="Documentation pratique"
      title="Guide d’utilisation"
      subtitle="Apprenez à maîtriser chacun des cinq outils de TEXTILO en moins d’une minute."
      onNavigate={onNavigate}
    >
      <div className="space-y-5">
        {guides.map((g, idx) => {
          const tool = TOOLS.find((t) => t.id === g.toolId)!;
          return (
            <article
              key={g.toolId}
              className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#4361EE]/10 text-[#4361EE] flex items-center justify-center shrink-0">
                    <ToolIcon toolId={g.toolId} className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-mono text-[#151B3D]/55">0{idx + 1}. {tool.category}</p>
                    <h2 className="text-lg font-bold text-[#151B3D]">{tool.name}</h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'tools', toolId: g.toolId })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#F8F9FF] text-[#151B3D] hover:bg-[#151B3D] hover:text-white transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Ouvrir l’outil
                </button>
              </div>
              <ol className="space-y-2 text-sm text-[#151B3D]/80 list-decimal pl-5 leading-relaxed">
                {g.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </article>
          );
        })}
      </div>
    </PageLayout>
  );
}

/* 6. Suggestions d'amélioration */
export function SuggestionsPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <PageLayout
      breadcrumb="Suggestions"
      eyebrow="Amélioration continue"
      title="Suggestions d’amélioration"
      subtitle="Vous souhaitez une nouvelle option sur un outil existant ou une amélioration d’ergonomie ? Rédigez votre proposition ci-dessous."
      onNavigate={onNavigate}
    >
      <InteractiveForm
        formType="suggestion"
        title="Proposer une amélioration"
        submitLabel="Enregistrer ma suggestion localement"
        subjectPlaceholder="Ex : Ajouter le comptage des mots les plus fréquents"
        messagePlaceholder="Expliquez le besoin, l'outil concerné et comment cette fonctionnalité vous aiderait..."
        categories={['Nouvel outil', 'Amélioration d’un outil existant', 'Ergonomie / Design', 'Accessibilité']}
        includeToolSelector
      />
    </PageLayout>
  );
}

/* 7. Signaler un problème */
export function ReportIssuePage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <PageLayout
      breadcrumb="Signaler un problème"
      eyebrow="Qualité & fiabilité"
      title="Signaler un problème"
      subtitle="Vous avez remarqué une erreur de calcul, un défaut d’affichage sur mobile ou un lien défectueux ? Préparez un rapport détaillé."
      onNavigate={onNavigate}
    >
      <InteractiveForm
        formType="report"
        title="Décrire le problème rencontré"
        submitLabel="Valider le signalement localement"
        subjectPlaceholder="Ex : Problème de mise en page sur écran Android"
        messagePlaceholder="Décrivez les étapes pour reproduire le problème, votre appareil et le navigateur utilisé..."
        categories={['Bug fonctionnel', 'Affichage / Responsive mobile', 'Contenu ou orthographe', 'Autre anomalie']}
        includeToolSelector
      />
    </PageLayout>
  );
}

/* 8. Politique de confidentialité */
export function PrivacyPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <PageLayout
      breadcrumb="Politique de confidentialité"
      eyebrow="Protection des données"
      title="Politique de confidentialité"
      subtitle="Explication fidèle et transparente des traitements réellement effectués lors de votre visite sur TEXTILO."
      onNavigate={onNavigate}
    >
      <article className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 sm:p-8 space-y-6 text-sm sm:text-base text-[#151B3D]/80 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">1. Traitement local de vos textes</h2>
          <p>
            Les cinq outils principaux de TEXTILO (compteur de texte, nettoyeur de texte,
            convertisseur de texte, comparateur de texte et générateur de QR code) exécutent leurs
            calculs directement dans la mémoire vive de votre navigateur web (JavaScript côté
            client). Les textes ou URL que vous saisissez ne sont ni envoyés vers un serveur de
            TEXTILO, ni enregistrés dans une base de données distante.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">2. Absence de compte utilisateur</h2>
          <p>
            TEXTILO ne demande ni création de compte, ni mot de passe, ni données d’identité pour
            utiliser ses outils gratuits.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">
            3. Stockage local dans votre navigateur (localStorage)
          </h2>
          <p>
            Seules deux catégories d’informations peuvent être mémorisées localement sur votre
            propre appareil, uniquement à votre initiative :
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Vos préférences de consentement relatives aux cookies.</li>
            <li>
              Les récapitulatifs que vous validez volontairement dans les formulaires Contact,
              Suggestions ou Signaler un problème, afin de vous permettre de les copier ou de les
              télécharger. Vous pouvez les supprimer à tout moment d’un simple clic.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">
            4. Hébergement et services tiers éventuels
          </h2>
          <p>
            Lors du chargement des pages web, l’hébergeur du site peut enregistrer des journaux
            techniques standards (adresse IP, date et heure d’accès, navigateur) nécessaires au bon
            acheminement des fichiers. Si l’éditeur active ultérieurement un service de mesure
            d’audience ou de publicité (telle que Google AdSense), cette activation restera soumise
            à votre consentement préalable via le module de gestion des cookies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">5. Vos droits</h2>
          <p>
            Vous pouvez à tout moment effacer le stockage local de votre navigateur via les
            paramètres de confidentialité de votre navigateur ou en utilisant le bouton de
            suppression disponible dans les formulaires et la gestion des cookies.
          </p>
        </section>
      </article>
    </PageLayout>
  );
}

/* 9. Politique relative aux cookies */
export function CookiesPage({
  onNavigate,
  onOpenCookieSettings,
}: {
  onNavigate: (route: PageRoute) => void;
  onOpenCookieSettings: () => void;
}) {
  return (
    <PageLayout
      breadcrumb="Politique relative aux cookies"
      eyebrow="Transparence technique"
      title="Politique relative aux cookies"
      subtitle="Détail des traceurs et espaces de stockage utilisés sur TEXTILO et gestion de votre consentement."
      onNavigate={onNavigate}
    >
      <article className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 sm:p-8 space-y-6 text-sm sm:text-base text-[#151B3D]/80 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">Qu’est-ce qu’un cookie ou stockage local ?</h2>
          <p>
            Un cookie (ou un espace de stockage local comme le <code>localStorage</code>) est une
            petite donnée enregistrée par votre navigateur sur votre appareil afin de conserver un
            état ou une préférence d’une visite à l’autre.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">Éléments utilisés actuellement sur TEXTILO</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Stockage technique essentiel :</strong> enregistre votre choix concernant le
              bandeau de consentement aux cookies (clé <code>textilo_cookie_consent_v1</code>).
            </li>
            <li>
              <strong>Historique local facultatif des formulaires :</strong> enregistre sur votre
              appareil les brouillons/récapitulatifs soumis dans les pages Contact, Suggestions et
              Signalement (clé <code>textilo_local_submissions_v1</code>).
            </li>
            <li>
              <strong>Publicité (inactive par défaut) :</strong> aucun script publicitaire n’est
              chargé tant que l’éditeur du site n’a pas configuré et activé un identifiant de
              régie conforme (par exemple Google AdSense). En cas d’activation future, votre
              consentement explicite sera demandé avant tout dépôt de cookie publicitaire.
            </li>
          </ul>
        </section>

        <div className="pt-2">
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#4361EE] hover:bg-[#3451D1] transition-colors cursor-pointer"
          >
            Modifier mes préférences cookies
          </button>
        </div>
      </article>
    </PageLayout>
  );
}

/* 10. Conditions générales d'utilisation */
export function TermsPage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <PageLayout
      breadcrumb="Conditions générales d’utilisation"
      eyebrow="Cadre d'utilisation"
      title="Conditions générales d’utilisation"
      subtitle="Règles simples encadrant l’accès libre et gratuit aux outils numériques TEXTILO."
      onNavigate={onNavigate}
    >
      <article className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 sm:p-8 space-y-6 text-sm sm:text-base text-[#151B3D]/80 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">1. Objet du service</h2>
          <p>
            TEXTILO met gratuitement à disposition des internautes cinq utilitaires web accessibles
            sans inscription : compteur de texte, nettoyeur de texte, convertisseur de casse,
            comparateur de texte et générateur de QR code.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">2. Usage responsable</h2>
          <p>
            L’utilisateur s’engage à utiliser la plateforme conformément aux lois en vigueur, sans
            tenter d’en perturber le fonctionnement technique ni générer de contenus illicites via
            les QR codes exportés.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">3. Exactitude et disponibilité</h2>
          <p>
            Les résultats fournis (décomptes, comparaisons, transformations et QR codes) sont
            calculés avec soin pour un usage courant. Il appartient toutefois à l’utilisateur de
            vérifier les textes et les QR codes générés avant toute impression ou publication
            critique. L’accès au site peut être interrompu temporairement pour maintenance.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">4. Propriété des contenus</h2>
          <p>
            L’utilisateur conserve l’entière propriété des textes qu’il saisit sur TEXTILO. La
            présentation graphique, l’architecture du site et les textes éditoriaux propres à
            TEXTILO demeurent protégés au titre du droit d’auteur.
          </p>
        </section>
      </article>
    </PageLayout>
  );
}

/* 11. Mentions légales */
export function LegalNoticePage({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <PageLayout
      breadcrumb="Mentions légales"
      eyebrow="Informations réglementaires"
      title="Mentions légales"
      subtitle="Informations légales relatives à l’édition et à l’hébergement du site TEXTILO."
      onNavigate={onNavigate}
    >
      <article className="bg-white rounded-2xl border border-[#151B3D]/10 p-6 sm:p-8 space-y-6 text-sm sm:text-base text-[#151B3D]/80 leading-relaxed">
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950">
          Note pour le propriétaire du site : avant la mise en ligne publique, remplacez les
          champs entre crochets ci-dessous par vos véritables coordonnées d’éditeur et d’hébergeur.
          Aucune coordonnée fictive n’a été inventée.
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">1. Éditeur du site</h2>
          <ul className="space-y-1.5">
            <li>
              <strong>Nom du site :</strong> TEXTILO
            </li>
            <li>
              <strong>Responsable de publication :</strong> [Nom ou raison sociale à compléter par
              l’éditeur]
            </li>
            <li>
              <strong>Adresse / Siège :</strong> [Adresse postale à compléter lors du déploiement]
            </li>
            <li>
              <strong>Contact électronique :</strong> [Adresse e-mail officielle à compléter lors du
              déploiement]
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">2. Hébergement</h2>
          <p>
            <strong>Prestataire d’hébergement :</strong> [Nom, adresse et site web de l’hébergeur
            retenu — ex. Netlify, Vercel, Cloudflare Pages, OVHcloud — à compléter lors de la
            publication].
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#151B3D]">3. Propriété intellectuelle</h2>
          <p>
            L’ensemble de l’interface, du nom TEXTILO, des textes informatifs et de la structure
            logicielle est réservé. Toute reproduction non autorisée du design ou du contenu
            éditorial est interdite.
          </p>
        </section>
      </article>
    </PageLayout>
  );
}

/* 12. Page 404 personnalisée */
export function NotFoundPage({
  unknownPath,
  onNavigate,
}: {
  unknownPath: string;
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="text-sm font-mono font-bold text-[#4361EE]">Erreur 404</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#151B3D] text-balance">
          Cette page est introuvable
        </h1>
        <p className="text-base text-[#151B3D]/75 leading-relaxed">
          L’adresse demandée ({unknownPath || 'inconnue'}) n’existe pas ou a été déplacée. Vous
          pouvez revenir à l’accueil ou ouvrir directement l’un des cinq outils TEXTILO.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4361EE] to-[#7209B7] hover:opacity-95 transition-opacity cursor-pointer"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            Retour à l’accueil
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'tools', toolId: 'compteur' })}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#151B3D] bg-white border border-[#151B3D]/15 hover:bg-[#F8F9FF] transition-colors cursor-pointer"
          >
            Accéder aux outils
          </button>
        </div>
      </div>
    </section>
  );
}
