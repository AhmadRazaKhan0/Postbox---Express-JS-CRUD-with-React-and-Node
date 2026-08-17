export interface Post {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  /** true when this post only exists locally and hasn't reached the server yet */
  synced?: boolean;
}

export interface PostInput {
  title: string;
  content: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
