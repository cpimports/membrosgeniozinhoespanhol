import React from 'react';
import { Gift } from 'lucide-react';
import { extraActivities } from '../data/extras';
import { ExtraActivityCard } from './ExtraActivityCard';

export const ExtraActivitiesSection: React.FC = () => {
  return (
    <div
      id="atividades-extras-section"
      className="shadow-lg border-2 border-amber-300/70 bg-gradient-to-b from-amber-50/40 via-white to-amber-50/20 rounded-2xl overflow-hidden"
    >
      <div className="p-5 sm:p-6 pb-2">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-400 text-amber-950 rounded-xl shrink-0">
              <Gift className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-900">
                  Materiais Extras & Coleções Especiais
                </h2>
                <span className="bg-amber-500 text-white font-bold text-xs px-2.5 py-0.5 rounded-full">
                  Desconto VIP de Membro
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Recursos lúdicos selecionados para transformar suas aulas e atendimentos terapêuticos.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 pt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {extraActivities.map((extra) => (
            <ExtraActivityCard key={extra.id} activity={extra} />
          ))}
        </div>
      </div>
    </div>
  );
};
