package com.aiinterview.platform.dto;

import java.util.UUID;

public class QuestionResponse {
    private UUID id;
    private String category;
    private String questionText;
    private int orderIndex;

    public QuestionResponse() {}

    public QuestionResponse(UUID id, String category, String questionText, int orderIndex) {
        this.id = id;
        this.category = category;
        this.questionText = questionText;
        this.orderIndex = orderIndex;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }

    public int getOrderIndex() { return orderIndex; }
    public void setOrderIndex(int orderIndex) { this.orderIndex = orderIndex; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private UUID id;
        private String category;
        private String questionText;
        private int orderIndex;

        public Builder id(UUID id) { this.id = id; return this; }
        public Builder category(String category) { this.category = category; return this; }
        public Builder questionText(String questionText) { this.questionText = questionText; return this; }
        public Builder orderIndex(int orderIndex) { this.orderIndex = orderIndex; return this; }

        public QuestionResponse build() {
            return new QuestionResponse(id, category, questionText, orderIndex);
        }
    }
}
