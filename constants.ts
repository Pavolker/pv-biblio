
import type { Book } from './types';
import { V1_BOOKS } from './data/v1-books';

export const BOOKS: Book[] = V1_BOOKS.map((b, idx) => ({
  id: idx + 1,
  title: b.title,
  author: 'Paulo Volker',
  coverUrl: `/${b.image}`,
  synopsis: b.synopsis,
  url: b.url ?? undefined,
  publishDate: b.publish_date ?? undefined,
  slides: [],
}));
