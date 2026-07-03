import Podcast from '../models/podcast.js';

export const podcastDal = {
  findAll: async () => {
    return await Podcast.findAll();
  },

  findById: async (id) => {
    return await Podcast.findByPk(id);
  },

  create: async (podcastData) => {
    return await Podcast.create(podcastData);
  },

  update: async (id, podcastData) => {
    const podcast = await Podcast.findByPk(id);
    if (!podcast) return null;
    return await podcast.update(podcastData);
  },

  delete: async (id) => {
    const podcast = await Podcast.findByPk(id);
    if (!podcast) return false;
    await podcast.destroy();
    return true;
  }
};