import { ChevronRight } from 'lucide-react';
import { TOOLS } from '../../data/content';
import type { PageRoute, ToolId } from '../../types/textilo';
import { TextCounterTool } from './TextCounterTool';
import { TextCleanerTool } from './TextCleanerTool';
import { TextConverterTool } from './TextConverterTool';
import { TextDiffTool } from './TextDiffTool';
import { QrCodeTool } from './QrCodeTool';
import { ToolIcon } from './ToolIcon';
import { AdSlot } from '../AdSlot';

interface ToolsWorkspaceProps {
  activeToolId: ToolId;
  onNavigate: (route: PageRoute) => void;
}

export function ToolsWorkspace({ activeToolId, onNavigate }: ToolsWorkspaceProps) {
  const activeTool = TOOLS.find((t) => t.id === activeToolId) ?? TOOLS[0];

  return (
    <section className="py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-[#151B3D]/60">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="hover:text-[#4361EE] transition-colors cursor-pointer"
          >
            Accueil
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Outils</span>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#151B3D] truncate">{activeTool.name}</span>
        </nav>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {TOOLS.map((tool) => {
            const isActive = tool.id === activeTool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate({ type: 'tools', toolId: tool.id })}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#151B3D] text-white shadow-xs'
                    : 'bg-white text-[#151B3D]/75 border border-[#151B3D]/10 hover:border-[#4361EE]/40 hover:text-[#151B3D]'
                }`}
              >
                <ToolIcon toolId={tool.id} className="w-4 h-4 shrink-0" />
                <span>{tool.shortName}</span>
              </button>
            );
          })}
        </div>

        <header className="space-y-2 pb-2">
          <div className="flex items-center gap-2 text-xs text-[#151B3D]/60">
            <span>{activeTool.category}</span>
            <span aria-hidden="true">·</span>
            <span>Traitement local dans le navigateur</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#151B3D] text-balance">
            {activeTool.name}
          </h1>
          <p className="text-sm sm:text-base text-[#151B3D]/75 max-w-2xl leading-relaxed">
            {activeTool.description}
          </p>
        </header>

        <AdSlot slotId="textilo-tool-top" format="horizontal" />

        <div>
          {activeTool.id === 'compteur' && <TextCounterTool />}
          {activeTool.id === 'nettoyeur' && <TextCleanerTool />}
          {activeTool.id === 'convertisseur' && <TextConverterTool />}
          {activeTool.id === 'comparateur' && <TextDiffTool />}
          {activeTool.id === 'qrcode' && <QrCodeTool />}
        </div>

        <AdSlot slotId="textilo-tool-bottom" format="horizontal" />
      </div>
    </section>
  );
}
