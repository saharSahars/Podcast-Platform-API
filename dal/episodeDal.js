import Episode from '../models/episode.js';

export const episodeDal = {

    
  findAll: async () => {
    return await Episode.findAll();
  },

  findById: async (id) => {
    return await Episode.findByPk(id);
  },

  findByPodcastId: async (podcastId) => {
    return await Episode.findAll({ where: { podcastId } });
  },

  create: async (episodeData) => {
    return await Episode.create(episodeData);
  },

  update: async (id, episodeData) => {
    const episode = await Episode.findByPk(id);
    if (!episode) return null;
    return await episode.update(episodeData);
  },

  delete: async (id) => {
    const episode = await Episode.findByPk(id);
    if (!episode) return false;
    await episode.destroy();
    return true;
  }
};