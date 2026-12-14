import { api } from "./client";

export const getPosts = () => api.get("/posts");

export const getPost = (postId) => api.get(`/posts/${postId}`);

export const createPost = (formData) => api.post("/posts", formData);

export const updatePost = ({ postId, formData }) => api.put(`/posts/${postId}`, formData);

export const deletePost = (postId) => api.delete(`/posts/${postId}`);

export const toggleLike = (postId) => api.put(`/posts/${postId}/like`, {});

export const toggleBookmark = (postId) => api.put(`/posts/${postId}/bookmark`, {});
