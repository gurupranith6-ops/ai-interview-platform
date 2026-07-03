package com.aiinterview.platform.dto;

import java.util.UUID;

public class AnswerReportResponse {
    private UUID id;
    private String questionText;
    private String category;
    private String modelAnswer;
    private String userAnswerText;
    private Integer score;
    private String aiExplanation;
    private String aiSuggestion;
    private Integer confidenceScore;

    public AnswerReportResponse() {}

    public AnswerReportResponse(UUID id, String questionText, String category, String modelAnswer, String userAnswerText, 
                                Integer score, String aiExplanation, String aiSuggestion, Integer confidenceScore) {
        this.id = id;
        this.questionText = questionText;
        this.category = category;
        this.modelAnswer = modelAnswer;
        this.userAnswerText = userAnswerText;
        this.score = score;
        this.aiExplanation = aiExplanation;
        this.aiSuggestion = aiSuggestion;
        this.confidenceScore = confidenceScore;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getModelAnswer() { return modelAnswer; }
    public void setModelAnswer(String modelAnswer) { this.modelAnswer = modelAnswer; }

    public String getUserAnswerText() { return userAnswerText; }
    public void setUserAnswerText(String userAnswerText) { this.userAnswerText = userAnswerText; }

    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }

    public String getAiExplanation() { return aiExplanation; }
    public void setAiExplanation(String aiExplanation) { this.aiExplanation = aiExplanation; }

    public String getAiSuggestion() { return aiSuggestion; }
    public void setAiSuggestion(String aiSuggestion) { this.aiSuggestion = aiSuggestion; }

    public Integer getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(Integer confidenceScore) { this.confidenceScore = confidenceScore; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private UUID id;
        private String questionText;
        private String category;
        private String modelAnswer;
        private String userAnswerText;
        private Integer score;
        private String aiExplanation;
        private String aiSuggestion;
        private Integer confidenceScore;

        public Builder id(UUID id) { this.id = id; return this; }
        public Builder questionText(String questionText) { this.questionText = questionText; return this; }
        public Builder category(String category) { this.category = category; return this; }
        public Builder modelAnswer(String modelAnswer) { this.modelAnswer = modelAnswer; return this; }
        public Builder userAnswerText(String userAnswerText) { this.userAnswerText = userAnswerText; return this; }
        public Builder score(Integer score) { this.score = score; return this; }
        public Builder aiExplanation(String aiExplanation) { this.aiExplanation = aiExplanation; return this; }
        public Builder aiSuggestion(String aiSuggestion) { this.aiSuggestion = aiSuggestion; return this; }
        public Builder confidenceScore(Integer confidenceScore) { this.confidenceScore = confidenceScore; return this; }

        public AnswerReportResponse build() {
            return new AnswerReportResponse(id, questionText, category, modelAnswer, userAnswerText, score, aiExplanation, aiSuggestion, confidenceScore);
        }
    }
}
