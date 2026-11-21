import React from 'react';
import { FolderDown } from 'lucide-react';
import { Material } from '../types';

interface ActivityCardProps {
  activity: Material;
  onView: (activity: Material) => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onView }) => {
  return (
    <div className="flex flex-col overflow-hidden bg-card border border-border/80 shadow-xs hover:shadow-lg hover:border-primary/40 transition-all duration-300 rounded-xl group">
      <div className="p-0 relative aspect-video bg-muted overflow-hidden">
        <img
          src={activity.thumbnailUrl}
          alt={`Thumbnail da atividade ${activity.title}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={activity.aiHint}
          loading="lazy"
        />
        <div className="absolute top-2 left-2 flex items-center gap-1.5 flex-wrap">
          <span className="bg-white/95 backdrop-blur-xs text-primary font-semibold text-xs shadow-xs px-2 py-0.5 rounded-md">
            {activity.category}
          </span>
        </div>
      </div>

      <div className="p-4 flex-grow flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {activity.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-border/50">
          <button
            type="button"
            onClick={() => onView(activity)}
            className="flex-1 py-2 px-3 text-xs font-bold rounded-lg border border-border hover:bg-muted text-foreground transition-colors cursor-pointer text-center"
          >
            Visualizar
          </button>
          <a
            href={activity.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2 px-3 text-xs font-bold rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <FolderDown className="w-3.5 h-3.5" />
            <span>Abrir Drive</span>
          </a>
        </div>
      </div>
    </div>
  );
};
