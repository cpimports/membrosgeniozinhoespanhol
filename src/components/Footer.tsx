import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-card border-t border-border mt-12 py-8 text-muted-foreground">
      <div className="container mx-auto px-4 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-border/60">
          <div className="flex items-center gap-3 text-center md:text-left">
            <img
              src="https://i.imgur.com/29Kp6BM.png"
              alt="Geniecito en Acción Logo"
              className="w-10 h-10 object-contain mx-auto md:mx-0"
            />
            <div>
              <p className="font-bold text-foreground text-sm">Geniecito en Acción</p>
              <p className="text-xs text-muted-foreground">
                ¡Un mundo donde jugar enseña y aprender encanta!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Ambiente Seguro</span>
            </div>
            <div className="flex items-center gap-1.5 text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full font-medium">
              <Lock className="w-3.5 h-3.5" />
              <span>Acceso Vitalicio Garantizado</span>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-muted-foreground/80 space-y-1">
          <p>© {new Date().getFullYear()} Geniecito en Acción. Todos los derechos reservados.</p>
          <p>Portal exclusivo para miembros. Prohibida la redistribución o reventa de los materiales sin autorización.</p>
        </div>
      </div>
    </footer>
  );
};
