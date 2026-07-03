import { episodeService } from '../services/episode.services.js';
import defaultLogger from '../utils/loggerUtil.js';






 const logger=defaultLogger;



 
export const getAllEpisodes= async (req, res) => {
    try {
      const { podcastId } = req.query;
      const episodes = await episodeService.getAll(podcastId);
      res.json(episodes);
    } catch (error) {
      logger.error(`Error in getAllEpisodes: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const getEpisodeById= async (req, res) => {
    try {
      const { id } = req.params;
      const episode = await episodeService.getById(id);
      if (!episode) return res.status(404).json({ error: 'Episode not found' });
      res.json(episode);
    } catch (error) {
      logger.error(`Error in getEpisodeById: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const createEpisode=async (req, res) => {
    try {
      const newEpisode = await episodeService.create(req.body);
      res.status(201).json(newEpisode);
    } catch (error) {
      logger.error(`Error in createEpisode: ${error.message}`);
      res.status(400).json({ error: 'Invalid data provided' });
    }
};

 export const updateEpisode=async (req, res) => {
    try {
      const { id } = req.params;
      const updated = await episodeService.update(id, req.body);
      if (!updated) return res.status(404).json({ error: 'Episode not found' });
      res.json({ message: 'Episode updated successfully', data: updated });
    } catch (error) {
      logger.error(`Error in updateEpisode: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const deleteEpisode=async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await episodeService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'Episode not found' });
      res.json({ message: 'Episode deleted successfully' });
    } catch (error) {
      logger.error(`Error in deleteEpisode: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};
