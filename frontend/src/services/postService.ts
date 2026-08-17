import { api } from "./api";
import type { ApiResponse, Post, PostInput } from "../types/post";

export const postService = {
  getAll: () => api.get<ApiResponse<Post[]>>("/posts"),
  getById: (id: string) => api.get<ApiResponse<Post>>(`/posts/${id}`),
  create: (input: PostInput) => api.post<ApiResponse<Post>>("/posts", input),
  update: (id: string, input: PostInput) =>
    api.put<ApiResponse<Post>>(`/posts/${id}`, input),
  remove: (id: string) => api.delete<ApiResponse<Post>>(`/posts/${id}`),
};
