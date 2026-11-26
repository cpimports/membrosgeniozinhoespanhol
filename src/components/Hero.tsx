import React from 'react';
import { Sparkles, FileText, FolderDown, ExternalLink } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="text-center space-y-4 pt-2">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Área Exclusiva para Miembros y Educadores</span>
      </div>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
        ¡Te damos la bienvenida a Geniecito en Acción!
      </h1>

      <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
        Las actividades están organizadas y separadas por categorías para facilitar tu rutina pedagógica.
        Haz clic en <strong>Abrir actividad</strong> en cualquiera de las tarjetas abajo para ver y descargar tus materiales.
      </p>

      {/* Destaque de +1.541 actividades en PDF */}
      <div className="max-w-xl mx-auto pt-2">
        <div className="bg-gradient-to-r from-primary/10 via-amber-50 to-primary/10 border border-primary/25 rounded-2xl p-4 sm:p-5 flex items-center justify-center text-center shadow-xs">
          <div className="flex flex-col sm:flex-row items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-xs">
              <FileText className="w-6 h-6" />
            </div>
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="text-2xl sm:text-3xl font-black text-primary tracking-tight">
                  +1.541
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
                  Actividades en PDF
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                En total, el portal contiene <strong>más de 1.541 actividades organizadas en PDF</strong> listas para imprimir.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Botão de Destaque Drive Completo (Tamanho Compacto) */}
      <div className="pt-1 flex justify-center">
        <a
          href="https://drive.google.com/drive/u/2/folders/1NfstVXsR24vfPGQmIgpzSH4Oav7-4Sge"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 active:scale-98 cursor-pointer"
        >
          <FolderDown className="w-4 h-4" />
          <span>Acceder a la Carpeta General de Google Drive</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
      </div>
    </div>
  );
};
