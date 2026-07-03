import { userInfoService } from '../services/user.info.services.js';
import  defaultLogger  from '../utils/loggerUtil.js';



export const getAllUsers=async(req,res)=> {
    try {
      const users = await userInfoService.getAll();
      res.json(users);
    } catch (error) {
      defaultLogger.error(`Error in getAllUsers: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const getUserById=async (req, res) => {
    try {
      const { id } = req.params;
      const user = await userInfoService.getById(id);
      if (!user) return res.status(404).json({ error: 'User not found' });
      res.json(user);
    } catch (error) {
      defaultLogger.error(`Error in getUserById: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};


export const updateProfile= async (req, res) => {
    try {
      const { id } = req.params;
      const updatedUser = await userInfoService.update(id, req.body);
      if (!updatedUser) return res.status(404).json({ error: 'User not found' });
      res.json({ message: 'Profile updated successfully', data: updatedUser });
    } catch (error) {
      defaultLogger.error(`Error in updateProfile: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const deleteUser=async(req,res)=>{
    try{
      const { id } =req.params;
      const deleted =await userInfoService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'User not found' });
      res.json({ message: 'User account deleted successfully' });
    } catch (error) {
     defaultLogger.error(`Error in deleteUser: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};
