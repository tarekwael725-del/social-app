import { api } from "./client";

export const getComments = (postId, { page = 1, limit = 10 } = {}) =>
  api.get(`/posts/${postId}/comments`, { params: { page, limit } });

export const createComment = ({ postId, formData }) =>
  api.post(`/posts/${postId}/comments`, formData);
