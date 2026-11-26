import React from 'react';
import { Gift, ExternalLink } from 'lucide-react';
import { bonos } from '../data/bonos';

export const BonosSection: React.FC = () => {
  return (
    <section className="space-y-4 pt-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-amber-500/10 text-amber-600 rounded-xl">
            <Gift className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Bonos Exclusivos
            </h2>
          </div>
        </div>
        <span className="text-xs sm:text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full w-fit">
          🎁 4 Recursos de Regalo Incluidos
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {bonos.map((item) => (
          <div
            key={item.id}
            className="bg-card border border-amber-200/60 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
          >
            <div>
              {/* Imagen del Bono con Emoji y Badge */}
              <div className="w-full h-44 overflow-hidden relative bg-muted/30">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-card/90 backdrop-blur-xs flex items-center justify-center text-lg shadow-xs border border-border/60">
                  <span>{item.emoji}</span>
                </div>
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-extrabold shadow-sm flex items-center gap-1">
                  <span>{item.badge}</span>
                </div>
              </div>

              {/* Título */}
              <div className="p-4 sm:p-5">
                <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Botón Acceder */}
            <div className="p-4 sm:p-5 pt-0">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl font-bold text-xs bg-amber-500 hover:bg-amber-600 text-white shadow-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Acceder</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
