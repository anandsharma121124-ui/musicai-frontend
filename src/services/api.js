import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// Song APIs
export const songAPI = {
  getAllSongs: (params) => api.get('/songs', { params }),
  getSongById: (id) => api.get(`/songs/${id}`),
  getTrendingSongs: (limit) => api.get('/songs/trending', { params: { limit } }),
  likeSong: (songId) => api.post(`/songs/${songId}/like`),
  getUserLikedSongs: (params) => api.get('/songs/user/liked', { params }),
};

// Artist APIs
export const artistAPI = {
  getAllArtists: (params) => api.get('/artists', { params }),
  getArtistById: (id) => api.get(`/artists/${id}`),
  getArtistSongs: (id, params) => api.get(`/artists/${id}/songs`, { params }),
  getTrendingArtists: (limit) => api.get('/artists/trending', { params: { limit } }),
  followArtist: (artistId) => api.post(`/artists/${artistId}/follow`),
};

// Album APIs
export const albumAPI = {
  getAllAlbums: (params) => api.get('/albums', { params }),
  getAlbumById: (id) => api.get(`/albums/${id}`),
  likeAlbum: (albumId) => api.post(`/albums/${albumId}/like`),
  getUserLikedAlbums: (params) => api.get('/albums/user/liked', { params }),
};

// Playlist APIs
export const playlistAPI = {
  createPlaylist: (data) => api.post('/playlists', data),
  getUserPlaylists: (params) => api.get('/playlists/user', { params }),
  getPlaylistById: (id) => api.get(`/playlists/${id}`),
  addSongToPlaylist: (playlistId, songId) =>
    api.post(`/playlists/${playlistId}/songs/${songId}`),
  removeSongFromPlaylist: (playlistId, songId) =>
    api.delete(`/playlists/${playlistId}/songs/${songId}`),
  deletePlaylist: (id) => api.delete(`/playlists/${id}`),
  updatePlaylist: (id, data) => api.put(`/playlists/${id}`, data),
  followPlaylist: (id) => api.post(`/playlists/${id}/follow`),
};

// Search APIs
export const searchAPI = {
  globalSearch: (query, limit) => api.get('/search', { params: { query, limit } }),
  searchSongs: (params) => api.get('/search/songs', { params }),
  searchArtists: (params) => api.get('/search/artists', { params }),
  searchAlbums: (params) => api.get('/search/albums', { params }),
  getSearchSuggestions: (query, limit) =>
    api.get('/search/suggestions', { params: { query, limit } }),
};

// Recommendation APIs
export const recommendationAPI = {
  getRecommendationsForUser: (limit) =>
    api.get('/recommendations/for-you', { params: { limit } }),
  getRecommendationsBecauseYouLiked: (songId, limit) =>
    api.get(`/recommendations/because-you-liked/${songId}`, { params: { limit } }),
  getSimilarArtists: (artistId, limit) =>
    api.get(`/recommendations/similar-artists/${artistId}`, { params: { limit } }),
  getDiscoverNewMusic: (limit) =>
    api.get('/recommendations/discover', { params: { limit } }),
  getTrendingRecommendations: (limit) =>
    api.get('/recommendations/trending', { params: { limit } }),
};

// Dashboard APIs
export const dashboardAPI = {
  getDashboardData: () => api.get('/dashboard/data'),
  getListeningHistory: (params) => api.get('/dashboard/history', { params }),
  getTopSongs: (params) => api.get('/dashboard/top-songs', { params }),
  getFavoriteGenres: () => api.get('/dashboard/favorite-genres'),
};

// User APIs
export const userAPI = {
  getUserProfile: (id) => api.get(`/users/${id}`),
  updateUserProfile: (data) => api.put('/users/profile', data),
  deleteUserAccount: (password) => api.delete('/users/account', { data: { password } }),
};

// Admin APIs
export const adminAPI = {
  getAllUsers: (params) => api.get('/admin/users', { params }),
  uploadSong: (formData) =>
    api.post('/admin/songs', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  createArtist: (data) => api.post('/admin/artists', data),
  uploadArtistImage: (id, formData) =>
    api.post(`/admin/artists/${id}/image`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  createAlbum: (data) => api.post('/admin/albums', data),
  uploadAlbumCover: (id, formData) =>
    api.post(`/admin/albums/${id}/cover`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteSong: (id) => api.delete(`/admin/songs/${id}`),
  getAnalytics: () => api.get('/admin/analytics'),
};

export default api;
