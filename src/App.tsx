import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  LayoutGrid,
  Shapes,
  Scissors,
  Package,
  Gamepad2,
  Crown,
  Gift,
  FolderDown,
  SearchX,
  X
} from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CommunitySection } from './components/CommunitySection';
import { ActivityCard } from './components/ActivityCard';
import { ActivityModal } from './components/ActivityModal';
import { ExtraActivitiesSection } from './components/ExtraActivitiesSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { materials } from './data/materials';
import { categories } from './data/categories';
import { Material } from './types';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  BookOpen,
  Shapes,
  Scissors,
  Package,
  Gamepad2,
  Crown,
  Gift,
};

export const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedActivity, setSelectedActivity] = useState<Material | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    if (categoryId === 'atividades-extras') {
      const el = document.getElementById('atividades-extras-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    setSelectedCategory(categoryId);
  };

  const filteredMaterials = useMemo(() => {
    return materials.filter((item) => {
      let matchesCat = true;
      if (selectedCategory !== 'all') {
        const cat = categories.find((c) => c.id === selectedCategory);
        if (cat) {
          matchesCat = item.category === cat.name;
        }
      }
      if (!matchesCat) return false;

      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase().trim();
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-background font-body">
      <main className="flex-1">
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
          <div className="space-y-8 -mt-2">
            {/* Header */}
            <Header />

            {/* Hero */}
            <Hero />

            {/* Community Section */}
            <CommunitySection />

            {/* Catalog Section */}
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-primary/10 text-primary rounded-xl">
                    <BookOpen className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                      Biblioteca de Atividades para Imprimir
                    </h2>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Selecione uma categoria abaixo ou busque pelo nome da atividade:
                    </p>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="w-full md:w-80 relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar atividade por nome..."
                    className="w-full pl-9 pr-9 py-2 rounded-xl text-xs sm:text-sm border border-border bg-card shadow-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {/* Todos */}
                <button
                  type="button"
                  onClick={() => handleCategoryClick('all')}
                  className={`px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 shadow-xs cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-primary text-primary-foreground shadow-md scale-102 ring-2 ring-primary/30'
                      : 'bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border/80'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
                  <span>Todos</span>
                  <span
                    className={`shrink-0 text-[10px] sm:text-[11px] px-1.5 py-0.2 rounded-full font-semibold ${
                      selectedCategory === 'all'
                        ? 'bg-white/20 text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {materials.length}
                  </span>
                </button>

                {/* Categories */}
                {categories.map((cat) => {
                  const count = materials.filter((m) => m.category === cat.name).length;
                  const isSelected = selectedCategory === cat.id;
                  const Icon = iconMap[cat.iconName] || BookOpen;

                  if (cat.id === 'atividades-extras') {
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategoryClick(cat.id)}
                        className="px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 shadow-xs cursor-pointer hover:scale-102"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-amber-700" />
                        <span>{cat.name}</span>
                      </button>
                    );
                  }

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryClick(cat.id)}
                      className={`px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 shadow-xs cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-primary-foreground shadow-md scale-102 ring-2 ring-primary/30'
                          : 'bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border/80'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{cat.name}</span>
                      <span
                        className={`shrink-0 text-[10px] sm:text-[11px] px-1.5 py-0.2 rounded-full font-semibold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Grid of Materials */}
              <div className="pt-2">
                {filteredMaterials.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredMaterials.map((activity) => (
                      <ActivityCard
                        key={activity.id}
                        activity={activity}
                        onView={(act) => setSelectedActivity(act)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 px-4 border border-dashed rounded-xl bg-muted/20 space-y-3">
                    <div className="p-3 bg-muted rounded-full w-fit mx-auto text-muted-foreground">
                      <SearchX className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-foreground">
                      Nenhuma atividade encontrada
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
                      Não encontramos atividades para a busca "{searchTerm}" na categoria selecionada.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedCategory('all');
                      }}
                      className="px-4 py-2 text-xs font-semibold rounded-lg border border-border hover:bg-muted text-foreground transition-colors cursor-pointer"
                    >
                      Ver todas as atividades
                    </button>
                  </div>
                )}
              </div>

              {/* Drive Root Banner */}
              <div className="mt-8 pt-6 border-t border-border/50 flex flex-col items-center text-center gap-3">
                <h3 className="text-sm font-bold text-foreground">
                  Prefere acessar todos os materiais de uma só vez?
                </h3>
                <p className="text-xs text-muted-foreground max-w-lg mb-1">
                  Você pode entrar diretamente na nossa pasta raiz do Google Drive e explorar todas as +1.500 atividades organizadas em um só lugar.
                </p>
                <a
                  href="https://drive.google.com/drive/u/2/folders/1gJc4ZMGqTSQuF9GMj4zc-gSaoUgFhVbp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto h-12 px-6 sm:px-8 text-sm font-extrabold shadow-md transition-transform hover:-translate-y-0.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center gap-2"
                >
                  <FolderDown className="w-5 h-5 mr-2" />
                  <span>ACESSAR PASTA GERAL NO DRIVE</span>
                </a>
              </div>
            </div>

            {/* Extra Activities Section */}
            <ExtraActivitiesSection />

            {/* FAQ Section */}
            <FaqSection />

            {/* Footer */}
            <Footer />

            {/* Activity Modal */}
            <ActivityModal
              activity={selectedActivity}
              isOpen={!!selectedActivity}
              onClose={() => setSelectedActivity(null)}
            />
          </div>
        </div>
      </main>
    </div>
  );
};
