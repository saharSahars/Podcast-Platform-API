import { Router } from 'express';
import { getPodcasts,
    getPodcastIdea,
     getPodcastById,
     createPodcast,
     updatePodcast,
     deletePodcast
    }
    from "../controller/podcast.controller.js"





const router = Router();

router.get('/', getPodcasts);

router.get('/idea', getPodcastIdea);

router.get('/:id', getPodcastById);

router.post('/', createPodcast);

router.put('/:id', updatePodcast);

router.delete('/:id', deletePodcast);

export default router;