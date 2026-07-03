import { Router } from 'express';

import {getAllUsers,
    getUserById,
    updateProfile,
    deleteUser
    }
    from "../controller/user.info.controller.js"

const router = Router();

router.get('/', getAllUsers);

router.get('/:id', getUserById);

router.put('/:id', updateProfile);


router.delete('/:id', deleteUser);

export default router;