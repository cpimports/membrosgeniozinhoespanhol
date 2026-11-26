import React from 'react';
import { FolderHeart, ExternalLink } from 'lucide-react';
import { tusMateriales } from '../data/tusMateriales';

export const TusMaterialesSection: React.FC = () => {
  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 text-primary rounded-xl">
            <FolderHeart className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            Tus Materiales
          </h2>
        </div>
        <span className="text-xs sm:text-sm font-semibold text-muted-foreground">
          +1.541 actividades organizadas en PDF
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {tusMateriales.map((item) => (
          <div
            key={item.id}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
          >
            <div>
              {/* Imagem do Card com Emoji e Badge */}
              <div className="w-full h-48 overflow-hidden relative bg-muted/30">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-card/90 backdrop-blur-xs flex items-center justify-center text-xl shadow-xs border border-border/60">
                  <span>{item.emoji}</span>
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-sm border border-white/20 flex items-center gap-1">
                  <span>{item.badge}</span>
                </div>
              </div>

              {/* Título */}
              <div className="p-5">
                <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Botão Acceder */}
            <div className="p-5 pt-0">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm bg-primary hover:bg-primary/90 text-primary-foreground shadow-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Acceder</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
