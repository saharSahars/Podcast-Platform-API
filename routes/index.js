import { Router } from 'express';
import authRoutes from './user.auth.routes.js';
import userRoutes from './user.info.routes.js';
import podcastRoutes from "./podcast.routes.js";
import episodeRoutes from './episode.routes.js';

const router = Router();


router.use('/users/auth', authRoutes);       

router.use('/users', userRoutes);     

router.use('/podcasts', podcastRoutes);

router.use('/episodes', episodeRoutes); 
export default router;