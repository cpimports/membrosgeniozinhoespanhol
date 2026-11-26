export interface MaterialFolder {
  id: number;
  emoji: string;
  title: string;
  url: string;
  imageUrl: string;
  badge: string;
}

export const tusMateriales: MaterialFolder[] = [
  {
    id: 1,
    emoji: "📘",
    title: "Guías para Padres",
    url: "https://drive.google.com/drive/folders/1WUS35KD8wzl0oPb1l7zK2bb_fmYqr7T_",
    imageUrl: "/cards/folder-guias-padres.png",
    badge: "+70 páginas"
  },
  {
    id: 2,
    emoji: "🗣️",
    title: "Lenguaje, Lectura y Escritura",
    url: "https://drive.google.com/drive/folders/16l4lHPliizoA_KgnLfBNEgu6xgwwLS52",
    imageUrl: "/cards/folder-lenguaje-lectura.png",
    badge: "+350 páginas"
  },
  {
    id: 3,
    emoji: "🔢",
    title: "Matemáticas",
    url: "https://drive.google.com/drive/folders/1uKOGO6B9yuxaOL1yEGHuLHRSI5Xq-gVC",
    imageUrl: "/cards/folder-matematicas.png",
    badge: "+350 páginas"
  },
  {
    id: 4,
    emoji: "🧠",
    title: "Atención y Estimulación Cognitiva",
    url: "https://drive.google.com/drive/folders/1scOuY09-d9fjJVooT4ro1vHrhVrphGl6",
    imageUrl: "/cards/folder-atencion-cognitiva.png",
    badge: "+250 páginas"
  },
  {
    id: 5,
    emoji: "💛",
    title: "Rutina, Emociones y Habilidades Sociales",
    url: "https://drive.google.com/drive/folders/1WnsxSgFZUKJ2uynxzQZiIdu6F1KI8ATt",
    imageUrl: "/cards/folder-rutina-emociones.png",
    badge: "+270 páginas"
  },
  {
    id: 6,
    emoji: "🎲",
    title: "Juegos Educativos",
    url: "https://drive.google.com/drive/folders/1iBHh3AMCOhJZm4EQXROqOvCrovqW9zZt",
    imageUrl: "/cards/folder-juegos-educativos.png",
    badge: "+35 páginas"
  }
];
