import type { APIRoute, GetStaticPaths } from 'astro';
import { articleCoverFile, bookCoverFile, getAllArticles, getBooks, type Article } from '../../lib/collections';
import { ogBookPaths, ogCoverPaths, renderOgBook, renderOgCover, type OgBook } from '../../lib/og';

// Prévias (WhatsApp, LinkedIn) em 1200×630: a capa dos artigos que abrem com imagem e o mockup dos livros.
export const getStaticPaths = (async () => {
  const [articles, pt, en] = await Promise.all([getAllArticles(), getBooks('pt'), getBooks('en')]);
  const books = [...pt, ...en];
  return [
    ...ogCoverPaths(articles, (entry) => articleCoverFile(entry as Article)),
    ...ogBookPaths(books, (id) => bookCoverFile(books.find((book) => book.id === id)!)),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const jpeg = props.book ? await renderOgBook(props.book as OgBook) : await renderOgCover(props.file as string);
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
};
