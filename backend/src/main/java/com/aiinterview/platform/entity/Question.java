package com.aiinterview.platform.entity;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "questions")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "interview_id", nullable = false)
    private Interview interview;

    @Column(nullable = false)
    private String category; // HR, TECHNICAL, BEHAVIORAL

    @Column(name = "question_text", nullable = false, columnDefinition = "TEXT")
    private String questionText;

    @Column(name = "model_answer", columnDefinition = "TEXT")
    private String modelAnswer;

    @Column(nullable = false)
    private Integer weight; // Default weight (e.g., 10)

    @Column(name = "order_index", nullable = false)
    private Integer orderIndex;

    public Question() {}

    public Question(UUID id, Interview interview, String category, String questionText, String modelAnswer, Integer weight, Integer orderIndex) {
        this.id = id;
        this.interview = interview;
        this.category = category;
        this.questionText = questionText;
        this.modelAnswer = modelAnswer;
        this.weight = weight;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Interview getInterview() { return interview; }
    public void setInterview(Interview interview) { this.interview = interview; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }

    public String getModelAnswer() { return modelAnswer; }
    public void setModelAnswer(String modelAnswer) { this.modelAnswer = modelAnswer; }

    public Integer getWeight() { return weight; }
    public void setWeight(Integer weight) { this.weight = weight; }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private UUID id;
        private Interview interview;
        private String category;
        private String questionText;
        private String modelAnswer;
        private Integer weight;
        private Integer orderIndex;

        public Builder id(UUID id) { this.id = id; return this; }
        public Builder interview(Interview interview) { this.interview = interview; return this; }
        public Builder category(String category) { this.category = category; return this; }
        public Builder questionText(String questionText) { this.questionText = questionText; return this; }
        public Builder modelAnswer(String modelAnswer) { this.modelAnswer = modelAnswer; return this; }
        public Builder weight(Integer weight) { this.weight = weight; return this; }
        public Builder orderIndex(Integer orderIndex) { this.orderIndex = orderIndex; return this; }

        public Question build() {
            return new Question(id, interview, category, questionText, modelAnswer, weight, orderIndex);
        }
    }
}
