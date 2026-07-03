package com.aiinterview.platform.service;

import com.aiinterview.platform.dto.ResumeAnalysisResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Optional;

public interface ResumeService {
    ResumeAnalysisResponse uploadAndAnalyze(String email, MultipartFile file, String targetRole) throws IOException;
    Optional<ResumeAnalysisResponse> getLatestAnalysis(String email);
}
