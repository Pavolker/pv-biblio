
export interface Slide {
  title: string;
  content: string;
  imageUrl?: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  coverUrl: string;
  synopsis: string;
  url?: string;
  publishDate?: string;
  slides: Slide[];
}
