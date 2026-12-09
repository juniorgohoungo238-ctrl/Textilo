import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Link2, QrCode, RotateCcw, Trash2 } from 'lucide-react';
import { copyToClipboard } from '../../utils/clipboard';

const COLOR_PRESETS = [
  { label: 'Bleu nuit', hex: '#151B3D' },
  { label: 'Bleu électrique', hex: '#4361EE' },
  { label: 'Violet', hex: '#7209B7' },
  { label: 'Noir classique', hex: '#000000' },
];

const SIZE_OPTIONS = [
  { label: 'Standard (256 px)', value: 256 },
  { label: 'Haute netteté (512 px)', value: 512 },
  { label: 'Impression (1024 px)', value: 1024 },
];

export function QrCodeTool() {
  const [content, setContent] = useState('https://textilo.example');
  const [fgColor, setFgColor] = useState('#151B3D');
  const [exportSize, setExportSize] = useState(512);
  const [errorLevel, setErrorLevel] = useState<'M' | 'Q' | 'H'>('M');
  const [qrError, setQrError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const trimmedContent = content.trim();
  const isUrl = /^https?:\/\/[^\s]+$/i.test(trimmedContent);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!trimmedContent) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      setQrError(null);
      return;
    }

    QRCode.toCanvas(
      canvas,
      trimmedContent,
      {
        width: 240,
        margin: 2,
        errorCorrectionLevel: errorLevel,
        color: {
          dark: fgColor,
          light: '#FFFFFF',
        },
      },
      (err) => {
        if (err) {
          setQrError('Le contenu saisi dépasse la capacité maximale d’un QR code.');
        } else {
          setQrError(null);
        }
      }
    );
  }, [trimmedContent, fgColor, errorLevel]);

  const handleDownloadPng = async () => {
    if (!trimmedContent || qrError) return;
    try {
      const dataUrl = await QRCode.toDataURL(trimmedContent, {
        width: exportSize,
        margin: 2,
        errorCorrectionLevel: errorLevel,
        color: {
          dark: fgColor,
          light: '#FFFFFF',
        },
      });
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `textilo-qrcode-${exportSize}px.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setQrError('Impossible de générer le fichier PNG pour ce contenu.');
    }
  };

  const handleCopyContent = async () => {
    const ok = await copyToClipboard(trimmedContent);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setContent('');
    setFgColor('#151B3D');
    setExportSize(512);
    setErrorLevel('M');
    setQrError(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-white rounded-2xl border border-[#151B3D]/10 p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="qr-input" className="text-sm font-semibold text-[#151B3D]">
            Texte ou adresse URL à encoder
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setContent('https://fr.wikipedia.org/wiki/Code_QR')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#151B3D]/80 bg-[#F8F9FF] hover:bg-[#4361EE]/10 hover:text-[#4361EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              Exemple d’URL
            </button>
            <button
              type="button"
              onClick={() => setContent('')}
              disabled={!content}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#151B3D]/70 bg-[#F8F9FF] hover:bg-red-50 hover:text-red-700 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              Effacer
            </button>
          </div>
        </div>

        <div>
          <textarea
            id="qr-input"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Collez un lien https://... ou écrivez un texte libre"
            rows={4}
            className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-4 py-3 text-sm sm:text-base text-[#151B3D] placeholder:text-[#151B3D]/40 focus:border-[#4361EE] focus:bg-white focus:outline-none resize-y"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#151B3D]/60">
            <span>
              Type détecté :{' '}
              <strong className="font-medium text-[#151B3D]">
                {!trimmedContent ? 'Aucun contenu' : isUrl ? 'Lien web (URL)' : 'Texte libre'}
              </strong>
            </span>
            <span className="font-mono tabular-nums">{trimmedContent.length} caractères</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#151B3D]/10">
          <div>
            <p className="text-xs font-semibold text-[#151B3D] mb-2">Couleur du QR code</p>
            <div className="grid grid-cols-2 gap-2">
              {COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.hex}
                  type="button"
                  onClick={() => setFgColor(preset.hex)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    fgColor === preset.hex
                      ? 'border-[#4361EE] bg-[#4361EE]/5 text-[#151B3D]'
                      : 'border-[#151B3D]/10 bg-white text-[#151B3D]/75 hover:bg-[#F8F9FF]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-sm shrink-0 border border-black/10"
                    style={{ backgroundColor: preset.hex }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="qr-size" className="block text-xs font-semibold text-[#151B3D] mb-1.5">
                Résolution PNG
              </label>
              <select
                id="qr-size"
                value={exportSize}
                onChange={(e) => setExportSize(Number(e.target.value))}
                className="w-full rounded-lg border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-3 py-2 text-xs font-medium text-[#151B3D] focus:border-[#4361EE] focus:outline-none"
              >
                {SIZE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#151B3D] mb-1.5">
                Tolérance aux erreurs
              </span>
              <div className="flex items-center gap-1 p-1 bg-[#F8F9FF] rounded-lg">
                {(['M', 'Q', 'H'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setErrorLevel(lvl)}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      errorLevel === lvl
                        ? 'bg-white text-[#151B3D] shadow-xs'
                        : 'text-[#151B3D]/60 hover:text-[#151B3D]'
                    }`}
                  >
                    {lvl === 'M' ? 'Moyenne' : lvl === 'Q' ? 'Élevée' : 'Maximale'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-[#151B3D]/15 text-[#151B3D] hover:bg-[#F8F9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Réinitialiser
          </button>

          <button
            type="button"
            onClick={handleCopyContent}
            disabled={!trimmedContent}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-[#151B3D]/15 text-[#151B3D] hover:bg-[#F8F9FF] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                Contenu copié
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copier le contenu saisi
              </>
            )}
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white rounded-2xl border border-[#151B3D]/10 p-6 flex flex-col items-center text-center">
        <p className="text-sm font-semibold text-[#151B3D]">Aperçu instantané</p>
        <p className="text-xs text-[#151B3D]/60 mt-1">
          Scannable immédiatement avec votre appareil photo
        </p>

        <div className="my-6 p-5 rounded-2xl bg-[#F8F9FF] border border-[#151B3D]/10 flex items-center justify-center min-h-[268px] w-full max-w-[280px]">
          {!trimmedContent ? (
            <div className="flex flex-col items-center gap-2 text-[#151B3D]/45">
              <QrCode className="w-12 h-12" aria-hidden="true" />
              <span className="text-xs">Saisissez un texte ou une URL</span>
            </div>
          ) : qrError ? (
            <p className="text-xs text-rose-700 px-2">{qrError}</p>
          ) : (
            <canvas
              ref={canvasRef}
              aria-label="Aperçu du QR code généré"
              className="rounded-lg bg-white shadow-xs"
            />
          )}
        </div>

        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={!trimmedContent || Boolean(qrError)}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4361EE] to-[#7209B7] hover:opacity-95 disabled:opacity-40 disabled:pointer-events-none shadow-sm transition-opacity whitespace-nowrap cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Télécharger en PNG ({exportSize}×{exportSize})
        </button>
      </div>
    </div>
  );
}
