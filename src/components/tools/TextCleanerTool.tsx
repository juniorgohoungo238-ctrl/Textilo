import { useMemo, useState } from 'react';
import { Check, Copy, FileText, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { cleanText } from '../../utils/textOperations';
import { copyToClipboard } from '../../utils/clipboard';
import type { CleanOptions } from '../../types/textilo';

const SAMPLE_DIRTY_TEXT = `   Voici   un texte   copié depuis un document PDF   avec beaucoup d'espaces inutiles.   



   Les paragraphes   comportent   souvent des   lignes vides répétées   et des espaces en début de ligne.   


   Grâce au nettoyeur TEXTILO,    tout devient propre   et lisible en un instant.   `;

const DEFAULT_OPTIONS: CleanOptions = {
  trimLines: true,
  collapseSpaces: true,
  removeEmptyLines: false,
  normalizeParagraphs: true,
  replaceTabsAndNbsp: true,
};

export function TextCleanerTool() {
  const [inputText, setInputText] = useState('');
  const [options, setOptions] = useState<CleanOptions>(DEFAULT_OPTIONS);
  const [appliedOutput, setAppliedOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const previewOutput = useMemo(() => cleanText(inputText, options), [inputText, options]);
  const displayOutput = appliedOutput !== null ? appliedOutput : previewOutput;

  const charsRemoved = Math.max(0, inputText.length - displayOutput.length);

  const handleToggleOption = (key: keyof CleanOptions) => {
    setAppliedOutput(null);
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApplyToSource = () => {
    const cleaned = cleanText(inputText, options);
    setAppliedOutput(cleaned);
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(displayOutput);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setInputText('');
    setOptions(DEFAULT_OPTIONS);
    setAppliedOutput(null);
  };

  const optionLabels: Array<{ key: keyof CleanOptions; label: string; desc: string }> = [
    {
      key: 'trimLines',
      label: 'Espaces en début et fin de ligne',
      desc: 'Supprime les retraits superflus avant et après chaque ligne.',
    },
    {
      key: 'collapseSpaces',
      label: 'Réduire les espaces multiples',
      desc: 'Remplace plusieurs espaces consécutifs par un espace unique.',
    },
    {
      key: 'removeEmptyLines',
      label: 'Supprimer toutes les lignes vides',
      desc: 'Condense le texte en éliminant chaque saut de ligne vide.',
    },
    {
      key: 'normalizeParagraphs',
      label: 'Nettoyer les paragraphes',
      desc: 'Limite les sauts excessifs et harmonise l’espacement entre blocs.',
    },
    {
      key: 'replaceTabsAndNbsp',
      label: 'Tabulations et caractères invisibles',
      desc: 'Convertit les tabulations et espaces insécables en espaces standards.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-semibold text-[#151B3D]">Options de nettoyage</h3>
          <button
            type="button"
            onClick={() => {
              setOptions({
                trimLines: true,
                collapseSpaces: true,
                removeEmptyLines: true,
                normalizeParagraphs: true,
                replaceTabsAndNbsp: true,
              });
              setAppliedOutput(null);
            }}
            className="text-xs font-medium text-[#4361EE] hover:underline cursor-pointer whitespace-nowrap"
          >
            Tout activer
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {optionLabels.map((opt) => (
            <label
              key={opt.key}
              className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                options[opt.key]
                  ? 'border-[#4361EE]/40 bg-[#4361EE]/[0.04]'
                  : 'border-[#151B3D]/10 bg-[#F8F9FF]/50 hover:bg-[#F8F9FF]'
              }`}
            >
              <input
                type="checkbox"
                checked={options[opt.key]}
                onChange={() => handleToggleOption(opt.key)}
                className="mt-0.5 h-4 w-4 rounded border-[#151B3D]/30 text-[#4361EE] focus:ring-[#4361EE]"
              />
              <span className="space-y-0.5">
                <span className="block text-sm font-medium text-[#151B3D]">{opt.label}</span>
                <span className="block text-xs text-[#151B3D]/60 leading-snug">{opt.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="cleaner-input" className="text-sm font-semibold text-[#151B3D]">
              Texte d’origine
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setInputText(SAMPLE_DIRTY_TEXT);
                  setAppliedOutput(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#151B3D]/80 bg-[#F8F9FF] hover:bg-[#4361EE]/10 hover:text-[#4361EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Exemple
              </button>
              <button
                type="button"
                onClick={() => {
                  setInputText('');
                  setAppliedOutput(null);
                }}
                disabled={!inputText}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#151B3D]/70 bg-[#F8F9FF] hover:bg-red-50 hover:text-red-700 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Effacer
              </button>
            </div>
          </div>

          <textarea
            id="cleaner-input"
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setAppliedOutput(null);
            }}
            placeholder="Collez votre texte brut contenant des espaces multiples ou des lignes vides..."
            rows={10}
            className="w-full flex-1 rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-4 py-3 text-sm sm:text-base leading-relaxed text-[#151B3D] placeholder:text-[#151B3D]/40 focus:border-[#4361EE] focus:bg-white focus:outline-none resize-y min-h-[240px]"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="cleaner-output" className="text-sm font-semibold text-[#151B3D]">
              Résultat nettoyé
            </label>
            <span className="text-xs text-[#151B3D]/60 font-mono tabular-nums">
              {charsRemoved > 0 ? `-${charsRemoved} car. superflus` : 'Prêt'}
            </span>
          </div>

          <textarea
            id="cleaner-output"
            value={displayOutput}
            readOnly
            placeholder="Le texte nettoyé apparaît ici automatiquement..."
            rows={10}
            className="w-full flex-1 rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF] px-4 py-3 text-sm sm:text-base leading-relaxed text-[#151B3D] placeholder:text-[#151B3D]/40 focus:outline-none resize-y min-h-[240px]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-[#151B3D]/15 bg-white text-[#151B3D] hover:bg-[#F8F9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Réinitialiser
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleApplyToSource}
            disabled={!inputText}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-[#4361EE]/30 bg-white text-[#4361EE] hover:bg-[#4361EE]/5 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Nettoyer le texte
          </button>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!displayOutput}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#4361EE] hover:bg-[#3451D1] disabled:opacity-40 disabled:pointer-events-none shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Résultat copié
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copier le résultat
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
