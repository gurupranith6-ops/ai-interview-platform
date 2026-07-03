import api from './api';

const adminService = {
  getCandidatesList: async () => {
    const response = await api.get('/admin/candidates');
    return response.data; // Returns List<CandidateSummaryResponse>
  }
};

export default adminService;
