export interface Material {
  id: string;
  title: string;
  category: string;
  thumbnailUrl: string;
  pdfUrl: string;
  isFavorite?: boolean;
  aiHint?: string;
}

export interface ExtraActivity {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  aiHint?: string;
  purchaseUrl: string;
  imageClassName?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
}
