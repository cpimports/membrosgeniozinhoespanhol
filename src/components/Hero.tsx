import React from 'react';
import { Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="text-center space-y-3 pt-2">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Área Exclusiva para Membros e Educadores</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
        Seja bem-vindo(a) ao Gêniozinho em Ação!
      </h1>
      <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
        As atividades estão{' '}
        <strong>organizadas e separadas por categorias</strong> para facilitar
        sua rotina pedagógica, e dentro das pastas do Google Drive você tem acesso a{' '}
        <strong>+1.500 atividades completas</strong> prontas para imprimir!
      </p>
    </div>
  );
};
