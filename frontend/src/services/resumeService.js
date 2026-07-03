import api from './api';

const resumeService = {
  uploadResume: async (file, targetRole = '') => {
    const formData = new FormData();
    formData.append('file', file);
    if (targetRole) {
      formData.append('targetRole', targetRole);
    }
    
    const response = await api.post('/resumes/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data; // Returns ResumeAnalysisResponse
  },

  getLatestResume: async () => {
    const response = await api.get('/resumes/latest');
    if (response.status === 204) {
      return null;
    }
    return response.data; // Returns ResumeAnalysisResponse or null
  }
};

export default resumeService;
