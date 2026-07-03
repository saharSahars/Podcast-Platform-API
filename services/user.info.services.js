import { userDal } from '../dal/userDal.js';

export const userInfoService = {
  getAll: async () => {
    return await userDal.findAll();
  },

  getById: async (id) => {
    return await userDal.findById(id);
  },

  update: async (id, updateData) => {
    return await userDal.update(id, updateData);
  },

  delete: async (id) => {
    return await userDal.delete(id);
  }
};