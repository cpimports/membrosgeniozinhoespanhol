import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  ExternalLink,
  Clock,
  Sparkles,
  Layers,
  SearchX,
} from 'lucide-react';
import {
  activitiesData,
  categoryMetaMap,
  ActivityCategoryName,
  Activity,
} from '../data/activities';

const CATEGORIES: ActivityCategoryName[] = [
  'Matemáticas',
  'Lectura y Escritura',
  'Formas y Colores',
  'Motricidad y Coordinación',
  'Atención, Memoria y Cognición',
  'Rutina, Emociones y Comunicación',
  'Guías para Padres (Autismo)',
];

// Função auxiliar para normalizar texto (ignorar acentos e maiúsculas na busca)
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const ActividadesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Contagem por categoria
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: activitiesData.length };
    CATEGORIES.forEach((cat) => {
      counts[cat] = 0;
    });
    activitiesData.forEach((act) => {
      counts[act.category] = (counts[act.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtragem dos cards
  const filteredActivities = useMemo(() => {
    const term = normalizeText(searchTerm.trim());

    return activitiesData.filter((item) => {
      const matchCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      if (!matchCategory) return false;

      if (!term) return true;

      const titleNorm = normalizeText(item.title);
      const descNorm = normalizeText(item.description || '');
      const catNorm = normalizeText(item.category);

      return (
        titleNorm.includes(term) ||
        descNorm.includes(term) ||
        catNorm.includes(term)
      );
    });
  }, [selectedCategory, searchTerm]);

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchTerm('');
  };

  return (
    <section id="actividades-section" className="space-y-6 pt-4 scroll-mt-20">
      {/* Cabeçalho da Seção */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-border/60">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Biblioteca Completa</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            Actividades
          </h2>

          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
            Explora las actividades agrupadas por área pedagógica. Haz clic en cada card para abrir su carpeta correspondiente en Google Drive.
          </p>
        </div>

        {/* Barra de Busca no Desktop / Tablet */}
        <div className="w-full md:w-80 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar actividad por nombre..."
            className="w-full pl-9 pr-9 py-2.5 rounded-xl text-xs sm:text-sm bg-card border border-border shadow-xs focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-muted-foreground/70"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5 rounded-md transition-colors"
              title="Borrar búsqueda"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Abas / Botões de Filtro por Categoria */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        {/* Botão "Todas" */}
        <button
          onClick={() => setSelectedCategory('all')}
          className={`shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 border shadow-xs cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-foreground text-background border-foreground shadow-sm scale-[1.02]'
              : 'bg-card text-foreground/80 border-border hover:bg-muted/70 hover:border-foreground/30'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Todas</span>
          <span
            className={`px-1.5 py-0.2 rounded-md text-[11px] font-extrabold ${
              selectedCategory === 'all'
                ? 'bg-background/20 text-background'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            {categoryCounts.all}
          </span>
        </button>

        {/* Botões de cada Categoria */}
        {CATEGORIES.map((catName) => {
          const meta = categoryMetaMap[catName];
          const isSelected = selectedCategory === catName;
          const count = categoryCounts[catName] || 0;

          return (
            <button
              key={catName}
              onClick={() => setSelectedCategory(catName)}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 border shadow-xs cursor-pointer ${
                isSelected
                  ? 'bg-card border-2 border-primary shadow-md scale-[1.02] text-foreground'
                  : 'bg-card text-foreground/80 border-border hover:bg-muted/70 hover:border-foreground/30'
              }`}
            >
              <span className="text-base leading-none">{meta.emoji}</span>
              <span>{catName}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] font-extrabold ${
                  isSelected
                    ? `${meta.badgeBg} ${meta.badgeText}`
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Indicador de Filtro Ativo / Resultados */}
      {(selectedCategory !== 'all' || searchTerm.trim() !== '') && (
        <div className="flex items-center justify-between bg-muted/40 border border-border/60 rounded-xl px-4 py-2 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>
              Mostrando <strong>{filteredActivities.length}</strong> de{' '}
              <strong>{activitiesData.length}</strong> actividades
            </span>
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                • Categoría: {selectedCategory}
              </span>
            )}
            {searchTerm.trim() !== '' && (
              <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                • Búsqueda: &ldquo;{searchTerm}&rdquo;
              </span>
            )}
          </div>
          <button
            onClick={handleClearFilters}
            className="text-primary hover:underline font-bold text-xs flex items-center gap-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Restablecer filtros</span>
          </button>
        </div>
      )}

      {/* Grade de Cards Responsiva (4 colunas desktop, 2 tablet, 1 celular) */}
      {filteredActivities.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredActivities.map((activity) => (
            <ActivityCardItem key={activity.id} activity={activity} />
          ))}
        </div>
      ) : (
        /* Estado Vazio */
        <div className="bg-card border border-dashed border-border rounded-2xl p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center mx-auto text-muted-foreground">
            <SearchX className="w-6 h-6" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-foreground">
            No se encontraron actividades
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            No hay resultados que coincidan con tu búsqueda &ldquo;{searchTerm}&rdquo; en esta categoría.
          </p>
          <button
            onClick={handleClearFilters}
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-bold shadow-xs hover:bg-primary/90 transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Ver todas las actividades</span>
          </button>
        </div>
      )}
    </section>
  );
};

// Componente Individual do Card
interface ActivityCardItemProps {
  activity: Activity;
}

const ActivityCardItem: React.FC<ActivityCardItemProps> = ({ activity }) => {
  const meta = categoryMetaMap[activity.category];
  const isAvailable =
    activity.link &&
    activity.link.trim() !== '' &&
    activity.link !== 'COLE_O_LINK_AQUI';

  const imageSrc = activity.imagem.startsWith('/')
    ? activity.imagem
    : `/cards/${activity.imagem}`;

  return (
    <div
      className={`bg-card rounded-2xl border ${meta.borderAccent} shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden group`}
    >
      <div>
        {/* Imagem de Capa no topo, proporção 3:2 (1200x800), w-full, object-cover, cantos arredondados iguais ao card */}
        <div className="w-full aspect-[3/2] overflow-hidden relative bg-muted/20">
          <img
            src={imageSrc}
            alt={activity.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {/* Emoji Badge Flutuante */}
          <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-card/90 backdrop-blur-xs flex items-center justify-center text-lg shadow-xs border border-border/60">
            <span>{meta.emoji}</span>
          </div>
          {/* Etiqueta da Categoria */}
          <div className="absolute top-3 right-3">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-tight shadow-xs ${meta.badgeBg} ${meta.badgeText}`}
            >
              {activity.category}
            </span>
          </div>
        </div>

        {/* Título e Descrição Curta */}
        <div className="p-4 space-y-1.5">
          <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2 min-h-[2.5rem] flex items-center">
            {activity.title}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {activity.description}
          </p>
        </div>
      </div>

      {/* Rodapé com Botão */}
      <div className="p-4 pt-0">
        {isAvailable ? (
          <a
            href={activity.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-xs ${meta.btnBg} cursor-pointer active:scale-98`}
          >
            <span>Abrir actividad</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        ) : (
          <div
            className="w-full py-2.5 px-3 rounded-xl font-semibold text-xs text-muted-foreground/80 bg-muted/60 border border-border/50 flex items-center justify-center gap-1.5 cursor-not-allowed select-none"
            title="Enlace en preparación"
          >
            <Clock className="w-3.5 h-3.5 opacity-70" />
            <span>Próximamente</span>
          </div>
        )}
      </div>
    </div>
  );
};
