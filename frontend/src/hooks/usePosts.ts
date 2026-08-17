import { useCallback, useEffect, useState } from "react";
import { postService } from "../services/postService";
import { localStorageService } from "../services/localStorageService";
import type { Post, PostInput } from "../types/post";

interface UsePostsResult {
  posts: Post[];
  isLoading: boolean;
  isOffline: boolean;
  error: string | null;
  addPost: (input: PostInput) => Promise<void>;
  editPost: (id: string, input: PostInput) => Promise<void>;
  removePost: (id: string) => Promise<void>;
  getPost: (id: string) => Post | undefined;
}

function sortByNewest(posts: Post[]): Post[] {
  return [...posts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

function makeLocalId(): string {
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function usePosts(): UsePostsResult {
  // Load from localStorage first so a reload never shows an empty screen.
  const [posts, setPosts] = useState<Post[]>(() =>
    sortByNewest(localStorageService.load())
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const persist = useCallback((next: Post[]) => {
    const sorted = sortByNewest(next);
    setPosts(sorted);
    localStorageService.save(sorted);
    return sorted;
  }, []);

  // On first mount, reconcile local cache with whatever the backend has.
  useEffect(() => {
    let cancelled = false;

    async function syncFromServer() {
      try {
        const res = await postService.getAll();
        if (cancelled) return;

        const serverPosts = res.data ?? [];
        const local = localStorageService.load();
        const unsyncedLocal = local.filter((p) => p.synced === false);

        // Keep anything created while offline, plus everything the server has.
        persist([...serverPosts, ...unsyncedLocal]);
        setIsOffline(false);
      } catch {
        if (cancelled) return;
        // Backend unreachable — keep working from localStorage.
        setIsOffline(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    syncFromServer();
    return () => {
      cancelled = true;
    };
  }, [persist]);

  const addPost = useCallback(
    async (input: PostInput) => {
      setError(null);
      try {
        const res = await postService.create(input);
        if (res.data) {
          persist([res.data, ...posts]);
          setIsOffline(false);
          return;
        }
      } catch {
        setIsOffline(true);
      }

      // Fall back to a local-only post so nothing is ever lost.
      const now = new Date().toISOString();
      const localPost: Post = {
        id: makeLocalId(),
        title: input.title.trim(),
        content: input.content.trim(),
        createdAt: now,
        updatedAt: now,
        synced: false,
      };
      persist([localPost, ...posts]);
    },
    [posts, persist]
  );

  const editPost = useCallback(
    async (id: string, input: PostInput) => {
      setError(null);
      try {
        const res = await postService.update(id, input);
        if (res.data) {
          persist(posts.map((p) => (p.id === id ? res.data as Post : p)));
          setIsOffline(false);
          return;
        }
      } catch {
        setIsOffline(true);
      }

      // Update locally even if the server call failed.
      persist(
        posts.map((p) =>
          p.id === id
            ? {
                ...p,
                title: input.title.trim(),
                content: input.content.trim(),
                updatedAt: new Date().toISOString(),
                synced: p.synced === false ? false : p.synced,
              }
            : p
        )
      );
    },
    [posts, persist]
  );

  const removePost = useCallback(
    async (id: string) => {
      setError(null);
      try {
        await postService.remove(id);
        setIsOffline(false);
      } catch {
        // If it's a purely local (never-synced) post, deleting locally is enough.
        setIsOffline(true);
      } finally {
        persist(posts.filter((p) => p.id !== id));
      }
    },
    [posts, persist]
  );

  const getPost = useCallback((id: string) => posts.find((p) => p.id === id), [
    posts,
  ]);

  return { posts, isLoading, isOffline, error, addPost, editPost, removePost, getPost };
}
