package com.aiinterview.platform.service;

import com.aiinterview.platform.dto.*;

import java.util.List;
import java.util.UUID;

public interface InterviewService {
    UserStatsResponse getUserStats(String email);
    List<InterviewSummaryResponse> getUserHistory(String email);
    InterviewResponse generateInterview(String email, GenerateInterviewRequest request);
    void submitAnswers(String email, UUID interviewId, SubmitInterviewRequest request);
    InterviewReportResponse evaluateInterview(String email, UUID interviewId);
    InterviewReportResponse getInterviewReport(String email, UUID interviewId);
}
