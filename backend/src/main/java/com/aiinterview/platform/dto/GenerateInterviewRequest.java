package com.aiinterview.platform.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class GenerateInterviewRequest {

    @NotBlank(message = "Job role is required")
    private String jobRole;

    @NotBlank(message = "Difficulty level is required")
    private String difficulty;

    @NotBlank(message = "Experience level is required")
    private String experienceLevel;

    @NotNull(message = "Question count is required")
    @Min(value = 1, message = "Must generate at least 1 question")
    @Max(value = 10, message = "Cannot exceed 10 questions")
    private Integer questionCount;

    public GenerateInterviewRequest() {}

    public GenerateInterviewRequest(String jobRole, String difficulty, String experienceLevel, Integer questionCount) {
        this.jobRole = jobRole;
        this.difficulty = difficulty;
        this.experienceLevel = experienceLevel;
        this.questionCount = questionCount;
    }

    public String getJobRole() { return jobRole; }
    public void setJobRole(String jobRole) { this.jobRole = jobRole; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; }

    public Integer getQuestionCount() { return questionCount; }
    public void setQuestionCount(Integer questionCount) { this.questionCount = questionCount; }
}
