package com.aiinterview.platform.service;

import com.aiinterview.platform.dto.CandidateSummaryResponse;
import com.aiinterview.platform.entity.*;
import com.aiinterview.platform.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private ResumeAnalysisRepository resumeAnalysisRepository;

    @Autowired
    private InterviewRepository interviewRepository;

    @Autowired
    private AnswerRepository answerRepository;

    @Override
    @Transactional(readOnly = true)
    public List<CandidateSummaryResponse> getCandidatesList() {
        List<User> candidates = userRepository.findByRole(Role.ROLE_USER);
        List<CandidateSummaryResponse> summaries = new ArrayList<>();

        for (User user : candidates) {
            Optional<Resume> resumeOpt = resumeRepository.findFirstByUserIdOrderByUploadedAtDesc(user.getId());
            Integer atsScore = null;
            String fileName = "No resume uploaded";
            
            if (resumeOpt.isPresent()) {
                Resume r = resumeOpt.get();
                fileName = r.getFileName();
                Optional<ResumeAnalysis> analysisOpt = resumeAnalysisRepository.findByResumeId(r.getId());
                if (analysisOpt.isPresent()) {
                    atsScore = analysisOpt.get().getAtsScore();
                }
            }

            long interviewCount = interviewRepository.countByUserId(user.getId());
            Double avgScoreVal = answerRepository.getAverageScoreByUserId(user.getId());
            double averageGrade = avgScoreVal != null ? avgScoreVal * 10 : 0.0;

            double resumeWeight = atsScore != null ? atsScore : 0.0;
            int readiness = (int) Math.round((0.4 * resumeWeight) + (0.6 * averageGrade));

            summaries.add(CandidateSummaryResponse.builder()
                    .userId(user.getId())
                    .firstName(user.getFirstName())
                    .lastName(user.getLastName())
                    .email(user.getEmail())
                    .resumeAtsScore(atsScore)
                    .resumeFileName(fileName)
                    .interviewCount(interviewCount)
                    .averageInterviewScore(averageGrade)
                    .placementReadinessScore(readiness)
                    .build());
        }

        return summaries;
    }
}
