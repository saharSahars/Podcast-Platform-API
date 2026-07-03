import { Router } from 'express';

import { register,
    login,
    logout,
    resetPassword,
    updatePassword
    } 
    from "../controller/user.auth.controller.js";


const  router = Router();

router.post('/register', register);

router.post('/login', login);

router.post('/logout', logout);


router.put("/:id/updatePassword",updatePassword)

router.post("/resetPassword",resetPassword)



export default router;