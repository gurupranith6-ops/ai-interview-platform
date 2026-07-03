package com.aiinterview.platform.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public class AnswerSubmission {

    @NotNull(message = "Question ID is required")
    private UUID questionId;

    @NotBlank(message = "User answer text is required")
    private String userAnswerText;

    public AnswerSubmission() {}

    public AnswerSubmission(UUID questionId, String userAnswerText) {
        this.questionId = questionId;
        this.userAnswerText = userAnswerText;
    }

    public UUID getQuestionId() { return questionId; }
    public void setQuestionId(UUID questionId) { this.questionId = questionId; }

    public String getUserAnswerText() { return userAnswerText; }
    public void setUserAnswerText(String userAnswerText) { this.userAnswerText = userAnswerText; }
}
