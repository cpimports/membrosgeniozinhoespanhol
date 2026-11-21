import React from 'react';
import { Sparkles, ShoppingCart } from 'lucide-react';
import { ExtraActivity } from '../types';

interface ExtraActivityCardProps {
  activity: ExtraActivity;
}

export const ExtraActivityCard: React.FC<ExtraActivityCardProps> = ({ activity }) => {
  return (
    <div className="flex flex-col overflow-hidden bg-card border-2 border-amber-200/80 shadow-sm hover:shadow-xl hover:border-amber-400 transition-all duration-300 rounded-xl group relative">
      <div className="absolute top-2.5 right-2.5 z-10">
        <div className="bg-amber-500 text-white font-bold text-[11px] shadow-xs px-2 py-0.5 rounded-full flex items-center gap-1">
          <Sparkles className="w-3 h-3 fill-white" />
          Preço Especial de Membro
        </div>
      </div>

      <div className="p-0 relative aspect-video bg-muted overflow-hidden">
        <img
          src={activity.imageUrl}
          alt={activity.title}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            activity.imageClassName || ''
          }`}
          data-ai-hint={activity.aiHint}
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between gap-3">
        <div>
          <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-0.5 rounded-md inline-block mb-1.5">
            {activity.category}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug group-hover:text-amber-800 transition-colors">
            {activity.title}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-2 whitespace-pre-line leading-relaxed">
            {activity.description}
          </p>
        </div>

        <div className="pt-3 border-t border-amber-100">
          <a
            href={activity.purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 hover:scale-102"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Garantir com Desconto VIP</span>
          </a>
        </div>
      </div>
    </div>
  );
};
