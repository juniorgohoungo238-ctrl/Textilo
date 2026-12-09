import { useState } from 'react';
import { Check, Copy, FileText, RotateCcw, Trash2 } from 'lucide-react';
import { convertTextCase } from '../../utils/textOperations';
import { copyToClipboard } from '../../utils/clipboard';
import type { CaseConversionMode } from '../../types/textilo';

const SAMPLE_CASE_TEXT =
  "bienvenue sur TEXTILO. utilisez cet outil pour transformer vos TITRES, articles ou listes d'un simple clic.";

const MODES: Array<{ id: CaseConversionMode; label: string; example: string }> = [
  { id: 'uppercase', label: 'Tout en MAJUSCULES', example: 'EXEMPLE DE TEXTE' },
  { id: 'lowercase', label: 'Tout en minuscules', example: 'exemple de texte' },
  {
    id: 'first-letter',
    label: 'Première lettre en majuscule',
    example: 'Exemple de texte',
  },
  {
    id: 'title-case',
    label: 'Chaque Mot En Majuscule',
    example: 'Exemple De Texte',
  },
  {
    id: 'sentence-case',
    label: 'Majuscule par phrase',
    example: 'Première phrase. Deuxième phrase.',
  },
  {
    id: 'toggle-case',
    label: 'Inverser la casse',
    example: 'eXEMPLE dE tEXTE',
  },
];

export function TextConverterTool() {
  const [sourceText, setSourceText] = useState('');
  const [activeMode, setActiveMode] = useState<CaseConversionMode>('uppercase');
  const [copied, setCopied] = useState(false);

  const convertedText = convertTextCase(sourceText, activeMode);

  const handleCopy = async () => {
    const ok = await copyToClipboard(convertedText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-6">
        <p className="text-sm font-semibold text-[#151B3D] mb-3">
          Choisissez le format de transformation
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {MODES.map((mode) => {
            const selected = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveMode(mode.id)}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#151B3D] text-white border-[#151B3D]'
                    : 'bg-[#F8F9FF]/70 text-[#151B3D] border-[#151B3D]/10 hover:border-[#4361EE]/40 hover:bg-white'
                }`}
              >
                <span className="block text-sm font-semibold whitespace-nowrap truncate">
                  {mode.label}
                </span>
                <span
                  className={`block mt-1 text-xs font-mono truncate ${
                    selected ? 'text-[#4CC9F0]' : 'text-[#151B3D]/55'
                  }`}
                >
                  {mode.example}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="converter-input" className="text-sm font-semibold text-[#151B3D]">
              Texte à convertir
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSourceText(SAMPLE_CASE_TEXT)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#151B3D]/80 bg-[#F8F9FF] hover:bg-[#4361EE]/10 hover:text-[#4361EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Exemple
              </button>
              <button
                type="button"
                onClick={() => setSourceText('')}
                disabled={!sourceText}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#151B3D]/70 bg-[#F8F9FF] hover:bg-red-50 hover:text-red-700 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Effacer
              </button>
            </div>
          </div>
          <textarea
            id="converter-input"
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Saisissez ou collez le texte à transformer..."
            rows={9}
            className="w-full flex-1 rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-4 py-3 text-sm sm:text-base leading-relaxed text-[#151B3D] placeholder:text-[#151B3D]/40 focus:border-[#4361EE] focus:bg-white focus:outline-none resize-y min-h-[220px]"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="converter-output" className="text-sm font-semibold text-[#151B3D]">
              Texte transformé
            </label>
            <span className="text-xs text-[#151B3D]/60">
              {MODES.find((m) => m.id === activeMode)?.label}
            </span>
          </div>
          <textarea
            id="converter-output"
            value={convertedText}
            readOnly
            placeholder="Le texte converti s'affiche instantanément ici..."
            rows={9}
            className="w-full flex-1 rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF] px-4 py-3 text-sm sm:text-base leading-relaxed text-[#151B3D] placeholder:text-[#151B3D]/40 focus:outline-none resize-y min-h-[220px]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setSourceText('');
            setActiveMode('uppercase');
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-[#151B3D]/15 bg-white text-[#151B3D] hover:bg-[#F8F9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Réinitialiser
        </button>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!convertedText}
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
  );
}
