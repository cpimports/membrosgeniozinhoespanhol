import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ActividadesSection } from './components/ActividadesSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background font-body">
      <main className="flex-1">
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
          <div className="space-y-8 -mt-2">
            {/* Header */}
            <Header />

            {/* Hero */}
            <Hero />

            {/* Actividades Detalladas (72 Cards com Filtro e Busca) */}
            <ActividadesSection />

            {/* FAQ Section */}
            <FaqSection />

            {/* Footer */}
            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
};
