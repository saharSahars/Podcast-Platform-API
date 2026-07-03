import { userAuthService } from '../services/user.auth.services.js';
import defaultLogger  from '../utils/loggerUtil.js';

export const register=async(req,res)=>{
    try{
      
      const newUser=await userAuthService.registerUser(req.body);
      res.status(201).json({ message: 'User registered successfully', userId: newUser.id });
    }catch(error){
      defaultLogger.error(`Error in register: ${error.message}`);
      res.status(400).json({ error: error.message || 'Registration failed' });
    }
};

export const login=async (req, res) => {
    try {
      const { email, password}=req.body;
      const result = await userAuthService.loginUser(email, password);
      res.json({ message: 'Login successful', token: result.token, user: result.user });
    } catch (error) {
      defaultLogger.error(`Error in login: ${error.message}`);
      res.status(401).json({ error: error.message || 'Invalid credentials' });
    }
};

export const logout=async (req, res) => {
    try {
      res.json({ message: 'Logged out successfully' });
    } catch (error) {
      defaultLogger.error(`Error in logout: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const resetPassword= async (req, res) => {
    try {
      const { email } = req.body;
      await userAuthService.resetPasswordLink(email);
      res.json({ message: 'Reset password link sent if email exists' });
    } catch (error) {
      defaultLogger.error(`Error in forgotPassword: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
};


export const updatePassword = async (req, res) => {
    try {
        const { email, currentPassword, newpassword } = req.body;
        const response = await userAuthService.updatePassword(email, currentPassword, newpassword);

        defaultLogger.info(`Password updated successfully for: ${email}`);

        const { status, ...cleanData } = response;
        res.status(response.status).send(cleanData);
    } catch (error) {
        defaultLogger.error(`Password update failed: ${error.message}`);
        res.status(error.status || 500).send(error.message);
    }
};