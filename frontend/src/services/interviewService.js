import api from './api';

const interviewService = {
  getStats: async () => {
    const response = await api.get('/interviews/stats');
    return response.data; // Returns UserStatsResponse
  },

  getHistory: async () => {
    const response = await api.get('/interviews');
    return response.data; // Returns List<InterviewSummaryResponse>
  },

  generateInterview: async (params) => {
    const response = await api.post('/interviews/generate', params);
    return response.data; // Returns InterviewResponse
  },

  submitInterview: async (id, answersPayload) => {
    const response = await api.post(`/interviews/${id}/submit`, answersPayload);
    return response.data;
  },

  evaluateInterview: async (id) => {
    const response = await api.post(`/interviews/${id}/evaluate`);
    return response.data; // Returns InterviewReportResponse
  },

  getInterviewReport: async (id) => {
    const response = await api.get(`/interviews/${id}/report`);
    return response.data; // Returns InterviewReportResponse
  }
};

export default interviewService;
