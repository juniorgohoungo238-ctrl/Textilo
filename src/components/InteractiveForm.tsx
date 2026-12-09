import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Download, Trash2 } from 'lucide-react';
import type { LocalFormSubmission } from '../types/textilo';
import { TOOLS } from '../data/content';
import { copyToClipboard } from '../utils/clipboard';

const STORAGE_KEY = 'textilo_local_submissions_v1';

interface InteractiveFormProps {
  formType: 'contact' | 'suggestion' | 'report';
  title: string;
  submitLabel: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  categories?: string[];
  includeToolSelector?: boolean;
}

export function InteractiveForm({
  formType,
  title,
  submitLabel,
  subjectPlaceholder,
  messagePlaceholder,
  categories,
  includeToolSelector = false,
}: InteractiveFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState(categories?.[0] ?? '');
  const [pageOrTool, setPageOrTool] = useState('Général / Accueil');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [lastSubmitted, setLastSubmitted] = useState<LocalFormSubmission | null>(null);
  const [history, setHistory] = useState<LocalFormSubmission[]>([]);
  const [copiedRecap, setCopiedRecap] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LocalFormSubmission[];
        setHistory(parsed.filter((item) => item.formType === formType));
      }
    } catch {
      // Ignore storage read issues
    }
  }, [formType]);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Veuillez indiquer votre nom ou pseudonyme (au moins 2 caractères).';
    }

    if (email.trim() !== '') {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!emailOk) {
        nextErrors.email = 'Le format de l’adresse e-mail semble invalide.';
      }
    }

    if (subject.trim().length < 4) {
      nextErrors.subject = 'Veuillez préciser un objet d’au moins 4 caractères.';
    }

    if (message.trim().length < 15) {
      nextErrors.message = 'Votre message doit contenir au moins 15 caractères pour être utile.';
    }

    if (!consent) {
      nextErrors.consent =
        'Veuillez confirmer avoir pris connaissance du fonctionnement local du formulaire.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const entry: LocalFormSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      formType,
      createdAt: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      category: categories ? category : undefined,
      pageOrTool: includeToolSelector ? pageOrTool : undefined,
      message: message.trim(),
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing: LocalFormSubmission[] = raw ? JSON.parse(raw) : [];
      const updated = [entry, ...existing].slice(0, 30);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHistory(updated.filter((item) => item.formType === formType));
    } catch {
      setHistory((prev) => [entry, ...prev]);
    }

    setLastSubmitted(entry);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setConsent(false);
    setErrors({});
  };

  const formatRecap = (item: LocalFormSubmission): string => {
    const typeLabel =
      item.formType === 'contact'
        ? 'Contact'
        : item.formType === 'suggestion'
        ? 'Suggestion d’amélioration'
        : 'Signalement de problème';

    return [
      `--- TEXTILO : ${typeLabel} ---`,
      `Date : ${new Date(item.createdAt).toLocaleString('fr-FR')}`,
      `Nom / Pseudo : ${item.name}`,
      item.email ? `E-mail indiqué : ${item.email}` : null,
      item.category ? `Catégorie : ${item.category}` : null,
      item.pageOrTool ? `Outil / Page : ${item.pageOrTool}` : null,
      `Objet : ${item.subject}`,
      `Message :\n${item.message}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyRecap = async (item: LocalFormSubmission) => {
    const ok = await copyToClipboard(formatRecap(item));
    if (ok) {
      setCopiedRecap(true);
      setTimeout(() => setCopiedRecap(false), 2000);
    }
  };

  const handleDownloadRecap = (item: LocalFormSubmission) => {
    const blob = new Blob([formatRecap(item)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `textilo-${item.formType}-${item.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDeleteEntry = (id: string) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing: LocalFormSubmission[] = raw ? JSON.parse(raw) : [];
      const updated = existing.filter((entry) => entry.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHistory(updated.filter((item) => item.formType === formType));
      if (lastSubmitted?.id === id) {
        setLastSubmitted(null);
      }
    } catch {
      setHistory((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[#4361EE]/25 bg-[#4361EE]/[0.05] p-4 text-sm text-[#151B3D]/85 leading-relaxed">
        <strong className="font-semibold text-[#151B3D]">Fonctionnement transparent :</strong>{' '}
        TEXTILO fonctionne sans serveur de messagerie externe ni collecte distante. Ce formulaire
        valide vos champs, enregistre un récapitulatif localement sur votre navigateur et vous
        permet de le copier ou de le télécharger en fichier texte pour le transmettre au
        responsable du site lorsqu’une adresse de réception est configurée.
      </div>

      {lastSubmitted && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-emerald-300 bg-emerald-50 p-5 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-emerald-950">
                Formulaire validé et enregistré localement
              </p>
              <p className="text-sm text-emerald-900/85 leading-relaxed">
                Votre récapitulatif « {lastSubmitted.subject} » est conservé dans la mémoire locale
                de votre navigateur. Aucun message n’a été envoyé par réseau faute de serveur mail
                connecté : vous pouvez copier ou télécharger ce récapitulatif ci-dessous.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pl-8">
            <button
              type="button"
              onClick={() => handleCopyRecap(lastSubmitted)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white border border-emerald-300 text-emerald-950 hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              {copiedRecap ? 'Récapitulatif copié' : 'Copier le récapitulatif'}
            </button>
            <button
              type="button"
              onClick={() => handleDownloadRecap(lastSubmitted)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Télécharger (.txt)
            </button>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-2xl border border-[#151B3D]/10 p-5 sm:p-8 space-y-5"
      >
        <h2 className="text-xl font-bold text-[#151B3D]">{title}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`${formType}-name`} className="block text-sm font-semibold text-[#151B3D] mb-1.5">
              Nom ou pseudonyme <span className="text-rose-600">*</span>
            </label>
            <input
              id={`${formType}-name`}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex : Camille Martin"
              className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-3.5 py-2.5 text-sm text-[#151B3D] focus:border-[#4361EE] focus:bg-white focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-rose-700 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${formType}-email`} className="block text-sm font-semibold text-[#151B3D] mb-1.5">
              Adresse e-mail (facultatif)
            </label>
            <input
              id={`${formType}-email`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nom@exemple.com"
              className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-3.5 py-2.5 text-sm text-[#151B3D] focus:border-[#4361EE] focus:bg-white focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-rose-700 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {(categories || includeToolSelector) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories && (
              <div>
                <label htmlFor={`${formType}-cat`} className="block text-sm font-semibold text-[#151B3D] mb-1.5">
                  Catégorie
                </label>
                <select
                  id={`${formType}-cat`}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-3.5 py-2.5 text-sm text-[#151B3D] focus:border-[#4361EE] focus:bg-white focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {includeToolSelector && (
              <div>
                <label htmlFor={`${formType}-tool`} className="block text-sm font-semibold text-[#151B3D] mb-1.5">
                  Outil ou page concernée
                </label>
                <select
                  id={`${formType}-tool`}
                  value={pageOrTool}
                  onChange={(e) => setPageOrTool(e.target.value)}
                  className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-3.5 py-2.5 text-sm text-[#151B3D] focus:border-[#4361EE] focus:bg-white focus:outline-none"
                >
                  <option value="Général / Accueil">Général / Accueil</option>
                  {TOOLS.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                  <option value="Affichage mobile">Affichage mobile</option>
                  <option value="Pages d'information / légales">Pages d’information / légales</option>
                </select>
              </div>
            )}
          </div>
        )}

        <div>
          <label htmlFor={`${formType}-subject`} className="block text-sm font-semibold text-[#151B3D] mb-1.5">
            Objet <span className="text-rose-600">*</span>
          </label>
          <input
            id={`${formType}-subject`}
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={subjectPlaceholder}
            className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-3.5 py-2.5 text-sm text-[#151B3D] focus:border-[#4361EE] focus:bg-white focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1.5 text-xs text-rose-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formType}-message`} className="block text-sm font-semibold text-[#151B3D] mb-1.5">
            Message détaillé <span className="text-rose-600">*</span>
          </label>
          <textarea
            id={`${formType}-message`}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={messagePlaceholder}
            className="w-full rounded-xl border border-[#151B3D]/15 bg-[#F8F9FF]/60 px-3.5 py-2.5 text-sm text-[#151B3D] focus:border-[#4361EE] focus:bg-white focus:outline-none resize-y"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-rose-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#151B3D]/30 text-[#4361EE] focus:ring-[#4361EE]"
            />
            <span className="text-xs text-[#151B3D]/75 leading-relaxed">
              Je comprends que ces informations sont validées et stockées uniquement sur cet appareil
              afin de préparer un récapitulatif exportable.
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1.5 text-xs text-rose-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.consent}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4361EE] to-[#7209B7] hover:opacity-95 transition-opacity cursor-pointer"
        >
          {submitLabel}
        </button>
      </form>

      {history.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#151B3D]/10 p-5 sm:p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#151B3D]">
            Demandes enregistrées sur cet appareil ({history.length})
          </h3>
          <div className="divide-y divide-[#151B3D]/10">
            {history.map((item) => (
              <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-semibold text-[#151B3D] truncate">{item.subject}</p>
                  <p className="text-xs text-[#151B3D]/60">
                    {item.name} · {new Date(item.createdAt).toLocaleString('fr-FR')}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyRecap(item)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[#151B3D]/15 hover:bg-[#F8F9FF] cursor-pointer"
                  >
                    Copier
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadRecap(item)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[#151B3D]/15 hover:bg-[#F8F9FF] cursor-pointer"
                  >
                    Télécharger
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteEntry(item.id)}
                    aria-label="Supprimer ce récapitulatif local"
                    className="p-1.5 rounded-lg text-[#151B3D]/55 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
