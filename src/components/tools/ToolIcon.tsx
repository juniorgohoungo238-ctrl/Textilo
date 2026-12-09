import {
  CaseSensitive,
  Eraser,
  GitCompareArrows,
  Hash,
  QrCode,
} from 'lucide-react';
import type { ToolId } from '../../types/textilo';

export function ToolIcon({
  toolId,
  className = 'w-5 h-5',
}: {
  toolId: ToolId;
  className?: string;
}) {
  switch (toolId) {
    case 'compteur':
      return <Hash className={className} aria-hidden="true" />;
    case 'nettoyeur':
      return <Eraser className={className} aria-hidden="true" />;
    case 'convertisseur':
      return <CaseSensitive className={className} aria-hidden="true" />;
    case 'comparateur':
      return <GitCompareArrows className={className} aria-hidden="true" />;
    case 'qrcode':
      return <QrCode className={className} aria-hidden="true" />;
  }
}
