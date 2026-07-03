import { Router } from 'express';
import {getAllEpisodes,
     getEpisodeById,
     createEpisode,
     updateEpisode,
     deleteEpisode
     }
     from "../controller/episode.controller.js"

     
const router = Router();

router.get('/', getAllEpisodes);

router.get('/:id', getEpisodeById);

router.post('/', createEpisode);

router.put('/:id', updateEpisode);

router.delete('/:id', deleteEpisode);

export default router;