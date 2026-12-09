/**
 * Emplacement publicitaire facultatif prêt pour Google AdSense.
 * Conformément aux consignes d'intégrité, aucune fausse publicité ni boîte vide
 * n'est affichée tant qu'un identifiant AdSense réel (VITE_ADSENSE_CLIENT) n'est pas configuré.
 */
interface AdSlotProps {
  slotId: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
}

export function AdSlot({ slotId, format = 'auto', className = '' }: AdSlotProps) {
  const adsenseClient = import.meta.env.VITE_ADSENSE_CLIENT as string | undefined;

  if (!adsenseClient) {
    return null;
  }

  return (
    <aside
      aria-label="Espace publicitaire"
      className={`w-full overflow-hidden rounded-xl border border-[#151B3D]/10 bg-white p-2 text-center ${className}`}
    >
      <ins
        className="adsbygoogle block"
        data-ad-client={adsenseClient}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
