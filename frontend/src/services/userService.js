import api from './api';

const userService = {
  updateProfile: async (profileData) => {
    const response = await api.put('/users/profile', profileData);
    return response.data; // Returns UserResponse
  }
};

export default userService;
