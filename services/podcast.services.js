import { podcastDal } from '../dal/podcastdal.js';
import axios from 'axios'; 


export const podcastService = {
  getAll: async (genre) => {
    const podcasts = await podcastDal.findAll();
    if (genre) {
      return podcasts.filter(p => p.genre && p.genre.toLowerCase() === genre.toLowerCase());
    }
    return podcasts;
  },

  getById: async (id) => {
    return await podcastDal.findById(id);
  },

  create: async (podcastData) => {
    return await podcastDal.create(podcastData);
  },

  update: async (id, podcastData) => {
    return await podcastDal.update(id, podcastData);
  },

  delete: async (id) => {
    return await podcastDal.delete(id);
  },

  getExternalIdea: async () => {
    try {
      const response = await axios.get("https://api.adviceslip.com/advice");
      return response.data.slip.advice;
    } catch (error) {
      throw new Error("Failed to fetch advice from external API");
    }
  }
};