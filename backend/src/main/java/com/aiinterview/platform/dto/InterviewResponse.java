package com.aiinterview.platform.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public class InterviewResponse {
    private UUID id;
    private String jobRole;
    private String difficulty;
    private String experienceLevel;
    private LocalDateTime startedAt;
    private List<QuestionResponse> questions;

    public InterviewResponse() {}

    public InterviewResponse(UUID id, String jobRole, String difficulty, String experienceLevel, LocalDateTime startedAt, List<QuestionResponse> questions) {
        this.id = id;
        this.jobRole = jobRole;
        this.difficulty = difficulty;
        this.experienceLevel = experienceLevel;
        this.startedAt = startedAt;
        this.questions = questions;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getJobRole() { return jobRole; }
    public void setJobRole(String jobRole) { this.jobRole = jobRole; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; }

    public LocalDateTime getStartedAt() { return startedAt; }
    public void setStartedAt(LocalDateTime startedAt) { this.startedAt = startedAt; }

    public List<QuestionResponse> getQuestions() { return questions; }
    public void setQuestions(List<QuestionResponse> questions) { this.questions = questions; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private UUID id;
        private String jobRole;
        private String difficulty;
        private String experienceLevel;
        private LocalDateTime startedAt;
        private List<QuestionResponse> questions;

        public Builder id(UUID id) { this.id = id; return this; }
        public Builder jobRole(String jobRole) { this.jobRole = jobRole; return this; }
        public Builder difficulty(String difficulty) { this.difficulty = difficulty; return this; }
        public Builder experienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; return this; }
        public Builder startedAt(LocalDateTime startedAt) { this.startedAt = startedAt; return this; }
        public Builder questions(List<QuestionResponse> questions) { this.questions = questions; return this; }

        public InterviewResponse build() {
            return new InterviewResponse(id, jobRole, difficulty, experienceLevel, startedAt, questions);
        }
    }
}
