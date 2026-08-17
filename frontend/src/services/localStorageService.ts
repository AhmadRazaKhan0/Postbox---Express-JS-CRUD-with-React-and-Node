import type { Post } from "../types/post";

const STORAGE_KEY = "posting-app-posts";

export const localStorageService = {
  load(): Post[] {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Post[]) : [];
    } catch {
      return [];
    }
  },

  save(posts: Post[]): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // Storage might be full or unavailable (private mode) — fail silently,
      // the in-memory state still keeps the app usable for this session.
    }
  },
};
