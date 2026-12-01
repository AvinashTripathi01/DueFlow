import type { Book } from "../lib/model";
export type BookProps = {
  book: Book;
  change: (update: (current: Book) => Book, message: string) => boolean;
};
export function field(data: FormData, key: string) {
  return String(data.get(key) ?? "").trim();
}
