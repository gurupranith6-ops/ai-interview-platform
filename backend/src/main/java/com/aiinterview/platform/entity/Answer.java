package com.aiinterview.platform.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "answers")
public class Answer {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id", nullable = false, unique = true)
    private Question question;

    @Column(name = "user_answer_text", nullable = false, columnDefinition = "TEXT")
    private String userAnswerText;

    private Integer score;

    @Column(name = "ai_explanation", columnDefinition = "TEXT")
    private String aiExplanation;

    @Column(name = "ai_suggestion", columnDefinition = "TEXT")
    private String aiSuggestion;

    @Column(name = "confidence_score")
    private Integer confidenceScore;

    @Column(name = "submitted_at", nullable = false)
    private LocalDateTime submittedAt;

    public Answer() {}

    public Answer(UUID id, Question question, String userAnswerText, Integer score, String aiExplanation, String aiSuggestion, Integer confidenceScore, LocalDateTime submittedAt) {
        this.id = id;
        this.question = question;
        this.userAnswerText = userAnswerText;
        this.score = score;
        this.aiExplanation = aiExplanation;
        this.aiSuggestion = aiSuggestion;
        this.confidenceScore = confidenceScore;
        this.submittedAt = submittedAt;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Question getQuestion() { return question; }
    public void setQuestion(Question question) { this.question = question; }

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

    public LocalDateTime getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(LocalDateTime submittedAt) { this.submittedAt = submittedAt; }

    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private UUID id;
        private Question question;
        private String userAnswerText;
        private Integer score;
        private String aiExplanation;
        private String aiSuggestion;
        private Integer confidenceScore;
        private LocalDateTime submittedAt;

        public Builder id(UUID id) { this.id = id; return this; }
        public Builder question(Question question) { this.question = question; return this; }
        public Builder userAnswerText(String userAnswerText) { this.userAnswerText = userAnswerText; return this; }
        public Builder score(Integer score) { this.score = score; return this; }
        public Builder aiExplanation(String aiExplanation) { this.aiExplanation = aiExplanation; return this; }
        public Builder aiSuggestion(String aiSuggestion) { this.aiSuggestion = aiSuggestion; return this; }
        public Builder confidenceScore(Integer confidenceScore) { this.confidenceScore = confidenceScore; return this; }
        public Builder submittedAt(LocalDateTime submittedAt) { this.submittedAt = submittedAt; return this; }

        public Answer build() {
            return new Answer(id, question, userAnswerText, score, aiExplanation, aiSuggestion, confidenceScore, submittedAt);
        }
    }
}
