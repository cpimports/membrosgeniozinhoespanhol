import React from 'react';
import { X, FolderDown, CheckCircle2 } from 'lucide-react';
import { Material } from '../types';

interface ActivityModalProps {
  activity: Material | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ActivityModal: React.FC<ActivityModalProps> = ({
  activity,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !activity) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 pb-3 border-b border-border bg-muted/20 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary/10 text-primary font-bold text-xs px-2.5 py-0.5 rounded-full">
              {activity.category}
            </span>
            <span className="text-xs text-muted-foreground border border-border px-2 py-0.5 rounded-full">
              Arquivo Digital em PDF
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground pr-8">
            {activity.title}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Material exclusivo pronto para imprimir em folha A4.
          </p>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 max-h-[65vh] overflow-y-auto">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-muted border border-border/80">
            <img
              src={activity.thumbnailUrl}
              alt={activity.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-foreground bg-muted/30 p-4 rounded-xl border border-border/50">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Formato PDF pronto em alta resolução (300 DPI)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Padronizado para folha sulfite A4 (pronto para imprimir)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Acesso imediato e download ilimitado pelo Google Drive</span>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-border bg-muted/10 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-border hover:bg-muted text-foreground transition-colors cursor-pointer"
          >
            Fechar
          </button>
          <a
            href={activity.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition-all hover:scale-102"
          >
            <FolderDown className="w-4 h-4" />
            <span>Abrir no Google Drive</span>
          </a>
        </div>
      </div>
    </div>
  );
};
