import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { faqItems } from '../data/faqs';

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

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="border border-border bg-card shadow-xs rounded-2xl overflow-hidden">
      <div className="p-5 sm:p-6 pb-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-primary/10 text-primary rounded-lg">
            <HelpCircle className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary">
              Preguntas Frecuentes & Centro de Ayuda
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Resuelve tus dudas sobre impresión, montaje y acceso a los materiales.
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 pt-2 space-y-4">
        <div className="divide-y divide-border/60">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-3">
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="w-full flex items-center justify-between text-left font-semibold text-sm sm:text-base text-foreground hover:text-primary transition-colors cursor-pointer py-1"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform duration-200 shrink-0 ml-2 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pt-2 pb-1 text-xs sm:text-sm text-muted-foreground leading-relaxed animate-in fade-in duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp support CTA */}
        <div className="pt-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            ¿Aún tienes dudas o necesitas ayuda con tu acceso?
          </p>
          <a
            href="https://wa.me/5514998411853"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#25D366] hover:bg-[#20ba59] text-white shadow-sm hover:shadow-md transition-all hover:scale-102"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white" />
            <span>Hablar con Soporte por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
