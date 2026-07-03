import { hashPassword, verifyPassword } from '../utils/hashUtil.js';
import { createToken } from '../utils/tokenUtil.js';
import { userDal } from '../dal/userDal.js';

export const userAuthService = {
  registerUser: async (userData) => {
    const { email, password } = userData;
    
    const existingUser = await userDal.findByEmail(email);
    if (existingUser) {
      throw new Error('Email is already registered');
    }

    const hashedPassword = await hashPassword(password);
    
    return await userDal.create({
      ...userData,
      password: hashedPassword
    });
  },

  loginUser: async (email, password) => {
    const user = await userDal.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isMatch = await verifyPassword(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    const payload = { id: user.id, email: user.email, role: user.role || 'user' };
    const token = await createToken(payload);

    const userResponse = { id: user.id, username: user.username, email: user.email, role: user.role };
    return { token, user: userResponse };
  },

  resetPasswordLink: async (email) => {
    const user = await userDal.findByEmail(email);
    if (!user) return;
    console.log(`Reset link requested for: ${email}`);
  }
};