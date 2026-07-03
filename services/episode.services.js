import { episodeDal } from '../dal/episodeDal.js';

export const episodeService = {
  getAll: async (podcastId) => {
    if (podcastId) {
      return await episodeDal.findByPodcastId(podcastId);
    }
    return await episodeDal.findAll();
  },

  getById: async (id) => {
    return await episodeDal.findById(id);
  },

  create: async (episodeData) => {
    return await episodeDal.create(episodeData);
  },

  update: async (id, episodeData) => {
    return await episodeDal.update(id, episodeData);
  },

  delete: async (id) => {
    return await episodeDal.delete(id);
  }
};