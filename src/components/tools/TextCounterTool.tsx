import { useMemo, useState } from 'react';
import { Check, Copy, FileText, RotateCcw, Trash2 } from 'lucide-react';
import { analyzeText } from '../../utils/textOperations';
import { copyToClipboard } from '../../utils/clipboard';

const SAMPLE_TEXT = `TEXTILO simplifie le travail quotidien sur vos écrits. Que vous prépariez un devoir universitaire, un article de blog ou une présentation professionnelle, connaître la structure exacte de votre texte est essentiel.

En un coup d'œil, cet outil calcule le nombre de mots, de caractères (avec et sans espaces), de phrases ainsi que de paragraphes. Tout s'exécute directement dans votre navigateur, sans enregistrer vos données.`;

export function TextCounterTool() {
  const [text, setText] = useState<string>('');
  const [copiedStats, setCopiedStats] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  const stats = useMemo(() => analyzeText(text), [text]);

  const handleCopyStats = async () => {
    const summary = [
      `Statistiques TEXTILO`,
      `Mots : ${stats.words}`,
      `Caractères (avec espaces) : ${stats.charsWithSpaces}`,
      `Caractères (sans espaces) : ${stats.charsWithoutSpaces}`,
      `Phrases : ${stats.sentences}`,
      `Paragraphes : ${stats.paragraphs}`,
      `Temps de lecture estimé : ${stats.readingTimeLabel}`,
    ].join('\n');
    const ok = await copyToClipboard(summary);
    if (ok) {
      setCopiedStats(true);
      setTimeout(() => setCopiedStats(false), 2000);
    }
  };

  const handleCopyText = async () => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    }
  };

  const statItems = [
    { label: 'Mots', value: stats.words, highlight: true },
    { label: 'Caractères (avec espaces)', value: stats.charsWithSpaces, highlight: false },
    { label: 'Caractères (sans espaces)', value: stats.charsWithoutSpaces, highlight: false },
    { label: 'Phrases', value: stats.sentences, highlight: false },
    { label: 'Paragraphes', value: stats.paragraphs, highlight: false },
    { label: 'Lecture estimée', value: stats.readingTimeLabel, highlight: false },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {statItems.map((item) => (
          <div
            key={item.label}
            className={`rounded-xl p-4 border transition-colors ${
              item.highlight
                ? 'bg-[#151B3D] text-white border-[#151B3D]'
                : 'bg-white text-[#151B3D] border-[#151B3D]/10'
            }`}
          >
            <p
              className={`text-xs font-medium truncate ${
                item.highlight ? 'text-[#4CC9F0]' : 'text-[#151B3D]/60'
              }`}
              title={item.label}
            >
              {item.label}
            </p>
            <p className="mt-2 text-2xl font-bold font-mono tabular-nums tracking-tight">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="counter-textarea" className="text-sm font-semibold text-[#151B3D]">
            Zone de saisie ou de collage
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setText(SAMPLE_TEXT)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#151B3D]/80 bg-[#F8F9FF] hover:bg-[#4361EE]/10 hover:text-[#4361EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Charger un exemple
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              disabled={!text}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#151B3D]/70 bg-[#F8F9FF] hover:bg-red-50 hover:text-red-700 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              Effacer
            </button>
          </div>
        </div>

        <textarea
          id="counter-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Collez ou écrivez votre texte ici pour obtenir immédiatement le décompte complet..."
          rows={10}
          className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-4 py-3.5 text-base leading-relaxed text-[#151B3D] placeholder:text-[#151B3D]/40 focus:border-[#4361EE] focus:bg-white focus:outline-none resize-y min-h-[220px]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-[#151B3D]/60">
            Calcul instantané en local · <span className="font-mono tabular-nums">{stats.lines}</span>{' '}
            {stats.lines > 1 ? 'lignes' : 'ligne'}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setText('')}
              disabled={!text}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-[#151B3D]/15 text-[#151B3D] hover:bg-[#F8F9FF] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Réinitialiser
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              disabled={!text}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-[#151B3D]/15 text-[#151B3D] hover:bg-[#F8F9FF] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  Texte copié
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copier le texte
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleCopyStats}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#4361EE] hover:bg-[#3451D1] shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedStats ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Résultats copiés
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copier les résultats
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
