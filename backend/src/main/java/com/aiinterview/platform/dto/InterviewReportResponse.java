package com.aiinterview.platform.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public class InterviewReportResponse {
    private UUID id;
    private String jobRole;
    private String difficulty;
    private String experienceLevel;
    private Integer totalScore;
    private Integer durationMinutes;
    private LocalDateTime startedAt;
    private LocalDateTime completedAt;
    private List<AnswerReportResponse> answers;

    public InterviewReportResponse() {}

    public InterviewReportResponse(UUID id, String jobRole, String difficulty, String experienceLevel, 
                                   Integer totalScore, Integer durationMinutes, LocalDateTime startedAt, 
                                   LocalDateTime completedAt, List<AnswerReportResponse> answers) {
        this.id = id;
        this.jobRole = jobRole;
        this.difficulty = difficulty;
        this.experienceLevel = experienceLevel;
        this.totalScore = totalScore;
        this.durationMinutes = durationMinutes;
        this.startedAt = startedAt;
        this.completedAt = completedAt;
        this.answers = answers;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getJobRole() { return jobRole; }
    public void setJobRole(String jobRole) { this.jobRole = jobRole; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; }

    public Integer getTotalScore() { return totalScore; }
    public void setTotalScore(Integer totalScore) { this.totalScore = totalScore; }

    public Integer getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }

    public LocalDateTime getStartedAt() { return startedAt; }
    public void setStartedAt(LocalDateTime startedAt) { this.startedAt = startedAt; }

    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }

    public List<AnswerReportResponse> getAnswers() { return answers; }
    public void setAnswers(List<AnswerReportResponse> answers) { this.answers = answers; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private UUID id;
        private String jobRole;
        private String difficulty;
        private String experienceLevel;
        private Integer totalScore;
        private Integer durationMinutes;
        private LocalDateTime startedAt;
        private LocalDateTime completedAt;
        private List<AnswerReportResponse> answers;

        public Builder id(UUID id) { this.id = id; return this; }
        public Builder jobRole(String jobRole) { this.jobRole = jobRole; return this; }
        public Builder difficulty(String difficulty) { this.difficulty = difficulty; return this; }
        public Builder experienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; return this; }
        public Builder totalScore(Integer totalScore) { this.totalScore = totalScore; return this; }
        public Builder durationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; return this; }
        public Builder startedAt(LocalDateTime startedAt) { this.startedAt = startedAt; return this; }
        public Builder completedAt(LocalDateTime completedAt) { this.completedAt = completedAt; return this; }
        public Builder answers(List<AnswerReportResponse> answers) { this.answers = answers; return this; }

        public InterviewReportResponse build() {
            return new InterviewReportResponse(id, jobRole, difficulty, experienceLevel, totalScore, durationMinutes, startedAt, completedAt, answers);
        }
    }
}
