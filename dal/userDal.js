import User from '../models/user.js';

export const userDal = {
  findAll: async () => {
    return await User.findAll({ 
      attributes: { exclude: ['password'] } 
    });
  },

  findById: async (id) => {
    return await User.findByPk(id, { 
      attributes: { exclude: ['password'] } 
    });
  },

  findByEmail: async (email) => {
    return await User.findOne({ where: { email } });
  },

  create: async (userData) => {
    return await User.create(userData);
  },

  update: async (id, updateData) => {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.update(updateData);
    
    return await User.findByPk(id, { 
      attributes: { exclude: ['password'] } 
    });
  },

  delete: async (id) => {
    const user = await User.findByPk(id);
    if (!user) return false;
    await user.destroy();
    return true;
  }
};