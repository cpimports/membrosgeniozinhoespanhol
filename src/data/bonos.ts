export interface BonoItem {
  id: number;
  emoji: string;
  badge: string;
  title: string;
  url: string;
  imageUrl: string;
}

export const bonos: BonoItem[] = [
  {
    id: 1,
    emoji: "🧩",
    badge: "Bono Exclusivo",
    title: "Cuaderno de Emparejamiento y Atención",
    url: "https://drive.google.com/",
    imageUrl: "/cards/bono-pareamento.jpeg"
  },
  {
    id: 2,
    emoji: "🌈",
    badge: "Bono Exclusivo",
    title: "150 Actividades Sensoriales - Foco y Calma",
    url: "https://drive.google.com/",
    imageUrl: "/cards/bono-sensorial.png"
  },
  {
    id: 3,
    emoji: "🗣️",
    badge: "Bono Exclusivo",
    title: "Tarjetas de Comunicación Visual (PECS)",
    url: "https://drive.google.com/",
    imageUrl: "/cards/bono-pecs.png"
  },
  {
    id: 4,
    emoji: "📖",
    badge: "Bono Exclusivo",
    title: "Cuaderno Fonológico - Habla y Lectura",
    url: "https://drive.google.com/",
    imageUrl: "/cards/bono-fonologico.png"
  }
];
