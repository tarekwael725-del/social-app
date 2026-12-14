import { api } from "./client";

export const getMyProfile = () => api.get("/users/profile-data");

export const getUserProfile = (userId) => api.get(`/users/${userId}/profile`);

export const getUserPosts = (userId) => api.get(`/users/${userId}/posts`);

export const getBookmarks = () => api.get("/users/bookmarks");

export const toggleFollow = (userId) => api.put(`/users/${userId}/follow`, {});

export const uploadProfilePhoto = (formData) => api.put("/users/upload-photo", formData);
