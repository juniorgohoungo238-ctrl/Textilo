import { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy, FileText, RotateCcw } from 'lucide-react';
import { compareTexts } from '../../utils/textOperations';
import { copyToClipboard } from '../../utils/clipboard';

const SAMPLE_A = `Bonjour à toute l'équipe,
La réunion de préparation est prévue mardi à 10h00 dans la salle B.
Merci de préparer le dossier technique et le budget prévisionnel.
Cordialement.`;

const SAMPLE_B = `Bonjour à toute l'équipe,
La réunion de préparation est déplacée jeudi à 14h30 dans la salle A.
Merci de préparer le dossier technique, le calendrier et le budget révisé.
Cordialement.`;

export function TextDiffTool() {
  const [textA, setTextA] = useState('');
  const [textB, setTextB] = useState('');
  const [viewMode, setViewMode] = useState<'words' | 'lines'>('words');
  const [copied, setCopied] = useState(false);

  const hasContent = textA.length > 0 || textB.length > 0;
  const diff = useMemo(() => compareTexts(textA, textB), [textA, textB]);

  const handleSwap = () => {
    setTextA(textB);
    setTextB(textA);
  };

  const handleCopyDiff = async () => {
    const lines = diff.lineSegments.map((seg) => {
      const prefix = seg.type === 'add' ? '+ [Ajout]' : seg.type === 'remove' ? '- [Suppression]' : '  [Identique]';
      return `${prefix} ${seg.value}`;
    });
    const summary = `Comparaison TEXTILO (Similitude : ${diff.similarityPercent}%)\n` + lines.join('\n');
    const ok = await copyToClipboard(summary);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-[#151B3D]/10 px-4 py-3">
        <div className="flex items-center gap-1 p-1 bg-[#F8F9FF] rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('words')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'words'
                ? 'bg-[#151B3D] text-white'
                : 'text-[#151B3D]/70 hover:text-[#151B3D]'
            }`}
          >
            Différences par mot
          </button>
          <button
            type="button"
            onClick={() => setViewMode('lines')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'lines'
                ? 'bg-[#151B3D] text-white'
                : 'text-[#151B3D]/70 hover:text-[#151B3D]'
            }`}
          >
            Différences par ligne
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setTextA(SAMPLE_A);
              setTextB(SAMPLE_B);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#151B3D]/80 bg-[#F8F9FF] hover:bg-[#4361EE]/10 hover:text-[#4361EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            Charger un exemple
          </button>
          <button
            type="button"
            onClick={handleSwap}
            disabled={!hasContent}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#151B3D]/80 bg-[#F8F9FF] hover:bg-[#4361EE]/10 hover:text-[#4361EE] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            Inverser
          </button>
          <button
            type="button"
            onClick={() => {
              setTextA('');
              setTextB('');
            }}
            disabled={!hasContent}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#151B3D]/70 bg-[#F8F9FF] hover:bg-red-50 hover:text-red-700 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Réinitialiser
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <label htmlFor="diff-text-a" className="text-sm font-semibold text-[#151B3D]">
              Texte original (Version A)
            </label>
            <span className="text-xs font-mono tabular-nums text-[#151B3D]/55">
              {textA.length} car.
            </span>
          </div>
          <textarea
            id="diff-text-a"
            value={textA}
            onChange={(e) => setTextA(e.target.value)}
            placeholder="Collez ici le texte de référence..."
            rows={8}
            className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-4 py-3 text-sm leading-relaxed text-[#151B3D] placeholder:text-[#151B3D]/40 focus:border-[#4361EE] focus:bg-white focus:outline-none resize-y min-h-[190px]"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <label htmlFor="diff-text-b" className="text-sm font-semibold text-[#151B3D]">
              Texte modifié (Version B)
            </label>
            <span className="text-xs font-mono tabular-nums text-[#151B3D]/55">
              {textB.length} car.
            </span>
          </div>
          <textarea
            id="diff-text-b"
            value={textB}
            onChange={(e) => setTextB(e.target.value)}
            placeholder="Collez ici le second texte à comparer..."
            rows={8}
            className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-4 py-3 text-sm leading-relaxed text-[#151B3D] placeholder:text-[#151B3D]/40 focus:border-[#4361EE] focus:bg-white focus:outline-none resize-y min-h-[190px]"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#151B3D]/10">
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <span className="font-semibold text-[#151B3D]">Résultat de la comparaison</span>
            <span className="text-[#151B3D]/40" aria-hidden="true">·</span>
            <span className="text-emerald-700 font-medium font-mono tabular-nums">
              + {viewMode === 'words' ? diff.addedWords : diff.addedLines}{' '}
              {viewMode === 'words' ? 'ajout(s)' : 'ligne(s) ajoutée(s)'}
            </span>
            <span className="text-[#151B3D]/40" aria-hidden="true">·</span>
            <span className="text-rose-700 font-medium font-mono tabular-nums">
              - {viewMode === 'words' ? diff.removedWords : diff.removedLines}{' '}
              {viewMode === 'words' ? 'suppression(s)' : 'ligne(s) supprimée(s)'}
            </span>
            <span className="text-[#151B3D]/40" aria-hidden="true">·</span>
            <span className="text-[#4361EE] font-semibold font-mono tabular-nums">
              Similitude : {diff.similarityPercent}%
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyDiff}
            disabled={!hasContent}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#4361EE] hover:bg-[#3451D1] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Comparatif copié
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copier le comparatif
              </>
            )}
          </button>
        </div>

        {!hasContent ? (
          <div className="py-10 text-center text-sm text-[#151B3D]/60">
            Saisissez deux textes ci-dessus (ou cliquez sur « Charger un exemple ») pour afficher
            les différences en temps réel.
          </div>
        ) : viewMode === 'words' ? (
          <div
            className="rounded-xl bg-[#F8F9FF] border border-[#151B3D]/10 p-4 sm:p-5 text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words"
            aria-live="polite"
          >
            {diff.wordSegments.map((seg, idx) => {
              if (seg.type === 'equal') {
                return <span key={idx}>{seg.value}</span>;
              }
              if (seg.type === 'remove') {
                return (
                  <del
                    key={idx}
                    title="Texte supprimé"
                    className="bg-rose-100 text-rose-900 line-through decoration-rose-600 px-1 rounded mx-0.5"
                  >
                    <span className="sr-only">Supprimé : </span>
                    {seg.value}
                  </del>
                );
              }
              return (
                <ins
                  key={idx}
                  title="Texte ajouté"
                  className="bg-emerald-100 text-emerald-900 no-underline font-medium px-1 rounded mx-0.5 border-b-2 border-emerald-500"
                >
                  <span className="sr-only">Ajouté : </span>
                  {seg.value}
                </ins>
              );
            })}
          </div>
        ) : (
          <div
            className="rounded-xl border border-[#151B3D]/10 overflow-hidden divide-y divide-[#151B3D]/10 font-mono text-xs sm:text-sm"
            aria-live="polite"
          >
            {diff.lineSegments.map((seg, idx) => {
              const rowClass =
                seg.type === 'add'
                  ? 'bg-emerald-50 text-emerald-950'
                  : seg.type === 'remove'
                  ? 'bg-rose-50 text-rose-950'
                  : 'bg-white text-[#151B3D]/85';
              const symbol = seg.type === 'add' ? '+' : seg.type === 'remove' ? '-' : ' ';
              return (
                <div key={idx} className={`flex items-start gap-3 px-4 py-2.5 ${rowClass}`}>
                  <span className="w-10 shrink-0 text-right opacity-50 tabular-nums select-none">
                    {seg.lineNumberA ?? ''}
                  </span>
                  <span className="w-10 shrink-0 text-right opacity-50 tabular-nums select-none">
                    {seg.lineNumberB ?? ''}
                  </span>
                  <span className="w-4 shrink-0 font-bold select-none" aria-hidden="true">
                    {symbol}
                  </span>
                  <span className="flex-1 whitespace-pre-wrap break-words">
                    {seg.value === '' ? ' ' : seg.value}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#151B3D]/65 pt-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold">
              + Ajout
            </span>
            <span>Présent uniquement dans la version B</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block px-1.5 py-0.5 rounded bg-rose-100 text-rose-900 line-through font-semibold">
              - Suppression
            </span>
            <span>Présent uniquement dans la version A</span>
          </span>
        </div>
      </div>
    </div>
  );
}
