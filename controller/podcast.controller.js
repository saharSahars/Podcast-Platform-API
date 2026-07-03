import { podcastService } from '../services/podcast.services.js';
import  defaultLogger  from '../utils/loggerUtil.js';


 const logger=defaultLogger;
export const  getPodcasts= async (req, res) => {
    try {
      const { genre } = req.query;
      const podcasts = await podcastService.getAll(genre);
      res.json(podcasts);
    } catch (error) {
      logger.error(`Error in getPodcasts: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const  getPodcastIdea= async (req, res) => {
    try {
      const idea = await podcastService.getExternalIdea();
      res.json({ success: true, idea });
    } catch (error) {
      logger.error(`Error in getPodcastIdea: ${error.message}`);
      res.status(500).json({ error: 'Failed to fetch idea from external service' });
    }
}

 
export const  getPodcastById= async (req, res) => {
  try {
    const { id } = req.params;
    const podcast = await podcastService.getById(id);
    if (!podcast) {
      return res.status(404).json({ error: 'Podcast not found' });
    }
     res.json(podcast);
  } catch (error) {
    logger.error(`Error in getPodcastById: ${error.message}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

export const  createPodcast= async (req, res) => {
    try {
      const newPodcast = await podcastService.create(req.body);
      res.status(201).json(newPodcast);
    } catch (error) {
      logger.error(`Error in createPodcast: ${error.message}`);
      res.status(400).json({ error: 'Invalid data provided' });
    }
}


export const updatePodcast= async (req, res) => {
    try {
      const { id } = req.params;
      const updated = await podcastService.update(id, req.body);
      if (!updated) return res.status(404).json({ error: 'Podcast not found' });
      res.json({ message: 'Podcast updated successfully', data: updated });
    } catch (error) {
      logger.error(`Error in updatePodcast: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
 };


export const deletePodcast= async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await podcastService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'Podcast not found' });
      res.json({ message: 'Podcast deleted successfully' });
    } catch (error) {
      logger.error(`Error in deletePodcast: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };
