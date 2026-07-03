package com.aiinterview.platform.service;

import com.aiinterview.platform.client.GeminiClient;
import com.aiinterview.platform.dto.*;
import com.aiinterview.platform.entity.*;
import com.aiinterview.platform.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
public class InterviewServiceImpl implements InterviewService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private InterviewRepository interviewRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private AnswerRepository answerRepository;

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private GeminiClient geminiClient;

    @Override
    @Transactional(readOnly = true)
    public UserStatsResponse getUserStats(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        long totalInterviews = interviewRepository.countByUserId(user.getId());
        
        Double avgScoreVal = answerRepository.getAverageScoreByUserId(user.getId());
        double averageScore = avgScoreVal != null ? avgScoreVal : 0.0;

        Double avgConfVal = answerRepository.getAverageConfidenceByUserId(user.getId());
        double averageConfidence = avgConfVal != null ? avgConfVal : 0.0;

        // Initialize category averages Map with default zeros
        Map<String, Double> categoryAverages = new HashMap<>();
        categoryAverages.put("TECHNICAL", 0.0);
        categoryAverages.put("HR", 0.0);
        categoryAverages.put("BEHAVIORAL", 0.0);

        List<Object[]> catStats = answerRepository.getCategoryAveragesByUserId(user.getId());
        if (catStats != null) {
            for (Object[] row : catStats) {
                if (row[0] != null && row[1] != null) {
                    String category = row[0].toString().toUpperCase();
                    Double score = ((Number) row[1]).doubleValue();
                    categoryAverages.put(category, score);
                }
            }
        }

        return UserStatsResponse.builder()
                .totalInterviews(totalInterviews)
                .averageScore(averageScore)
                .averageConfidence(averageConfidence)
                .categoryAverages(categoryAverages)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<InterviewSummaryResponse> getUserHistory(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        List<Interview> interviews = interviewRepository.findByUserIdOrderByStartedAtDesc(user.getId());
        List<InterviewSummaryResponse> summaries = new ArrayList<>();

        for (Interview interview : interviews) {
            int qCount = questionRepository.countByInterviewId(interview.getId());
            summaries.add(InterviewSummaryResponse.builder()
                    .id(interview.getId())
                    .jobRole(interview.getJobRole())
                    .difficulty(interview.getDifficulty())
                    .experienceLevel(interview.getExperienceLevel())
                    .totalScore(interview.getTotalScore())
                    .durationMinutes(interview.getDurationMinutes())
                    .startedAt(interview.getStartedAt())
                    .completedAt(interview.getCompletedAt())
                    .questionCount(qCount)
                    .build());
        }

        return summaries;
    }

    @Override
    @Transactional
    public InterviewResponse generateInterview(String email, GenerateInterviewRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        Optional<Resume> resumeOpt = resumeRepository.findFirstByUserIdOrderByUploadedAtDesc(user.getId());
        String resumeText = null;
        if (resumeOpt.isPresent()) {
            try {
                Path path = Paths.get(resumeOpt.get().getFilePath() + ".txt");
                if (Files.exists(path)) {
                    resumeText = Files.readString(path);
                }
            } catch (Exception e) {
                System.err.println("Failed to read cached resume text: " + e.getMessage());
            }
        }

        List<GeminiClient.GeminiQuestion> gQuestions = geminiClient.generateQuestions(
                request.getJobRole(),
                request.getDifficulty(),
                request.getExperienceLevel(),
                request.getQuestionCount(),
                resumeText
        );

        Interview interview = Interview.builder()
                .user(user)
                .jobRole(request.getJobRole())
                .difficulty(request.getDifficulty().toUpperCase())
                .experienceLevel(request.getExperienceLevel().toUpperCase())
                .startedAt(LocalDateTime.now())
                .build();
        interview = interviewRepository.save(interview);

        List<QuestionResponse> questionResponses = new ArrayList<>();
        int index = 0;
        for (GeminiClient.GeminiQuestion gq : gQuestions) {
            Question q = Question.builder()
                    .interview(interview)
                    .category(gq.getCategory().toUpperCase())
                    .questionText(gq.getQuestionText())
                    .modelAnswer(gq.getModelAnswer())
                    .weight(10)
                    .orderIndex(index++)
                    .build();
            q = questionRepository.save(q);

            questionResponses.add(QuestionResponse.builder()
                    .id(q.getId())
                    .category(q.getCategory())
                    .questionText(q.getQuestionText())
                    .orderIndex(q.getOrderIndex())
                    .build());
        }

        return InterviewResponse.builder()
                .id(interview.getId())
                .jobRole(interview.getJobRole())
                .difficulty(interview.getDifficulty())
                .experienceLevel(interview.getExperienceLevel())
                .startedAt(interview.getStartedAt())
                .questions(questionResponses)
                .build();
    }

    @Override
    @Transactional
    public void submitAnswers(String email, UUID interviewId, SubmitInterviewRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new IllegalArgumentException("Interview session not found with ID: " + interviewId));

        if (!interview.getUser().getId().equals(user.getId())) {
            throw new SecurityException("Unauthorized access to submit this interview session.");
        }

        LocalDateTime completedAt = LocalDateTime.now();
        interview.setCompletedAt(completedAt);

        long diffMinutes = Duration.between(interview.getStartedAt(), completedAt).toMinutes();
        interview.setDurationMinutes((int) (diffMinutes > 0 ? diffMinutes : 1));
        interviewRepository.save(interview);

        for (AnswerSubmission sub : request.getAnswers()) {
            Question q = questionRepository.findById(sub.getQuestionId())
                    .orElseThrow(() -> new IllegalArgumentException("Question not found with ID: " + sub.getQuestionId()));

            if (!q.getInterview().getId().equals(interviewId)) {
                throw new IllegalArgumentException("Question does not belong to the active interview session.");
            }

            Answer answer = Answer.builder()
                    .question(q)
                    .userAnswerText(sub.getUserAnswerText())
                    .submittedAt(LocalDateTime.now())
                    .build();
            answerRepository.save(answer);
        }
    }

    @Override
    @Transactional
    public InterviewReportResponse evaluateInterview(String email, UUID interviewId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new IllegalArgumentException("Interview session not found with ID: " + interviewId));

        if (!interview.getUser().getId().equals(user.getId())) {
            throw new SecurityException("Unauthorized access to evaluate this interview session.");
        }

        List<Question> questions = questionRepository.findByInterviewIdOrderByOrderIndexAsc(interviewId);
        
        for (Question q : questions) {
            Optional<Answer> answerOpt = answerRepository.findByQuestionId(q.getId());
            if (answerOpt.isPresent()) {
                Answer answer = answerOpt.get();
                if (answer.getScore() == null) {
                    GeminiClient.GeminiAnswerGrading grading = geminiClient.gradeAnswer(
                            q.getQuestionText(),
                            answer.getUserAnswerText(),
                            q.getModelAnswer()
                    );
                    answer.setScore(grading.getScore());
                    answer.setConfidenceScore(grading.getConfidenceScore());
                    answer.setAiExplanation(grading.getAiExplanation());
                    answer.setAiSuggestion(grading.getAiSuggestion());
                    answerRepository.save(answer);
                }
            }
        }

        // Calculate and save overall percentage score
        int totalPoints = 0;
        int gradedQuestions = 0;
        for (Question q : questions) {
            Optional<Answer> answerOpt = answerRepository.findByQuestionId(q.getId());
            if (answerOpt.isPresent() && answerOpt.get().getScore() != null) {
                totalPoints += answerOpt.get().getScore();
                gradedQuestions++;
            }
        }
        
        int overallScorePercent = gradedQuestions > 0 ? (int) Math.round((double) totalPoints / (gradedQuestions * 10) * 100) : 0;
        interview.setTotalScore(overallScorePercent);
        interviewRepository.save(interview);

        return getInterviewReport(email, interviewId);
    }

    @Override
    @Transactional(readOnly = true)
    public InterviewReportResponse getInterviewReport(String email, UUID interviewId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new IllegalArgumentException("Interview session not found with ID: " + interviewId));

        if (!interview.getUser().getId().equals(user.getId())) {
            throw new SecurityException("Unauthorized access to retrieve this report card.");
        }

        List<Question> questions = questionRepository.findByInterviewIdOrderByOrderIndexAsc(interviewId);
        List<AnswerReportResponse> answersList = new ArrayList<>();

        for (Question q : questions) {
            Optional<Answer> answerOpt = answerRepository.findByQuestionId(q.getId());
            AnswerReportResponse.Builder builder = AnswerReportResponse.builder()
                    .questionText(q.getQuestionText())
                    .category(q.getCategory())
                    .modelAnswer(q.getModelAnswer());

            if (answerOpt.isPresent()) {
                Answer ans = answerOpt.get();
                builder.id(ans.getId())
                       .userAnswerText(ans.getUserAnswerText())
                       .score(ans.getScore())
                       .aiExplanation(ans.getAiExplanation())
                       .aiSuggestion(ans.getAiSuggestion())
                       .confidenceScore(ans.getConfidenceScore());
            } else {
                builder.userAnswerText("No answer submitted.")
                       .score(0)
                       .aiExplanation("Candidate did not provide a response to this question.")
                       .aiSuggestion("Always attempt to write response keywords to gain points.")
                       .confidenceScore(0);
            }

            answersList.add(builder.build());
        }

        return InterviewReportResponse.builder()
                .id(interview.getId())
                .jobRole(interview.getJobRole())
                .difficulty(interview.getDifficulty())
                .experienceLevel(interview.getExperienceLevel())
                .totalScore(interview.getTotalScore())
                .durationMinutes(interview.getDurationMinutes())
                .startedAt(interview.getStartedAt())
                .completedAt(interview.getCompletedAt())
                .answers(answersList)
                .build();
    }
}
