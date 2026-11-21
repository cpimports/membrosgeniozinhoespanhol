import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52s-.67-.16-.917-2.207c-.247-.602-.494-.56-.669-.568-.175-.008-.371-.01-.57-.01s-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.203 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 7.234 3.143 2.112 2.112 3.141 4.595 3.14 7.237 0 5.452-4.436 9.887-9.887 9.887" />
  </svg>
);

export const CommunitySection: React.FC = () => {
  return (
    <div className="rounded-3xl border border-purple-100 bg-[#fbf9fe] shadow-sm overflow-hidden mb-8">
      {/* Mobile Banner */}
      <div className="sm:hidden w-full relative border-b border-purple-100">
        <img
          src="/comunidade-mobile.jpg"
          alt="Faça parte da nossa comunidade exclusiva"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Desktop Banner */}
      <div className="hidden sm:block w-full relative border-b border-purple-100">
        <img
          src="/comunidade-desktop.png"
          alt="Faça parte da nossa comunidade exclusiva"
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <div className="bg-white rounded-2xl border border-emerald-100 shadow-[0_4px_20px_-4px_rgba(16,185,129,0.1)] p-5 sm:p-6 flex flex-col lg:flex-row gap-6 lg:items-center hover:shadow-[0_8px_30px_-4px_rgba(16,185,129,0.15)] transition-all duration-300 group">
          <div className="flex-1 lg:max-w-[340px]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                <WhatsAppIcon className="h-6 w-6 fill-[#25D366]" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-emerald-950 uppercase tracking-wide leading-tight">
                  💬 Faça parte da nossa Comunidade VIP
                </h3>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tenha um espaço exclusivo para professores que querem receber ideias novas,
              encontrar inspiração e ter mais praticidade no dia a dia.
            </p>
          </div>

          {/* Desktop Features */}
          <div className="flex-1 hidden md:flex flex-col gap-2.5 justify-center py-4 lg:py-0 border-y lg:border-y-0 lg:border-x border-border/50 lg:px-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#25D366] shrink-0" />
              <span className="text-xs font-semibold text-foreground">Atividades novas todos os dias</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#25D366] shrink-0" />
              <span className="text-xs font-semibold text-foreground">Ideias para deixar suas aulas mais criativas</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#25D366] shrink-0" />
              <span className="text-xs font-semibold text-foreground">Troca de experiências com outros professores</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#25D366] shrink-0" />
              <span className="text-xs font-semibold text-foreground">Apoio e ajuda sempre que precisar</span>
            </div>
          </div>

          {/* Mobile Features */}
          <div className="md:hidden flex flex-col gap-1.5 pt-2 pb-4 border-b border-border/50">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#25D366] shrink-0" />
              <span className="text-xs font-semibold text-foreground">Atividades novas todos os dias</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#25D366] shrink-0" />
              <span className="text-xs font-semibold text-foreground">Ideias para deixar suas aulas mais criativas</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#25D366] shrink-0" />
              <span className="text-xs font-semibold text-foreground">Troca de experiências e apoio mútuo</span>
            </div>
          </div>

          {/* WhatsApp Group Links */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <a
              href="https://chat.whatsapp.com/ETxeF3IfwBU9JUjsDZRSkH"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#25D366] hover:bg-[#20ba59] text-white shadow-sm hover:shadow-md transition-all hover:scale-102"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>Entrar no Grupo VIP 1</span>
            </a>
            <a
              href="https://chat.whatsapp.com/CufYIxDNV9q0liISIoiVFO?s=cl&p=i&mlu=4&ilr=4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#25D366] hover:bg-[#20ba59] text-white shadow-sm hover:shadow-md transition-all hover:scale-102"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>Entrar no Grupo VIP 2</span>
            </a>
            <a
              href="https://chat.whatsapp.com/BlHMuCGSsndCGGiOdftWDx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#25D366] hover:bg-[#20ba59] text-white shadow-sm hover:shadow-md transition-all hover:scale-102"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>Entrar no Grupo VIP 3</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
