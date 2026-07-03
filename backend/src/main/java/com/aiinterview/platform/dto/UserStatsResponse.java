package com.aiinterview.platform.dto;

import java.util.Map;

public class UserStatsResponse {
    private long totalInterviews;
    private double averageScore;
    private double averageConfidence;
    private Map<String, Double> categoryAverages; // Map categories ("TECHNICAL", "HR", "BEHAVIORAL") to score averages

    public UserStatsResponse() {}

    public UserStatsResponse(long totalInterviews, double averageScore, double averageConfidence, Map<String, Double> categoryAverages) {
        this.totalInterviews = totalInterviews;
        this.averageScore = averageScore;
        this.averageConfidence = averageConfidence;
        this.categoryAverages = categoryAverages;
    }

    public long getTotalInterviews() { return totalInterviews; }
    public void setTotalInterviews(long totalInterviews) { this.totalInterviews = totalInterviews; }

    public double getAverageScore() { return averageScore; }
    public void setAverageScore(double averageScore) { this.averageScore = averageScore; }

    public double getAverageConfidence() { return averageConfidence; }
    public void setAverageConfidence(double averageConfidence) { this.averageConfidence = averageConfidence; }

    public Map<String, Double> getCategoryAverages() { return categoryAverages; }
    public void setCategoryAverages(Map<String, Double> categoryAverages) { this.categoryAverages = categoryAverages; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private long totalInterviews;
        private double averageScore;
        private double averageConfidence;
        private Map<String, Double> categoryAverages;

        public Builder totalInterviews(long totalInterviews) { this.totalInterviews = totalInterviews; return this; }
        public Builder averageScore(double averageScore) { this.averageScore = averageScore; return this; }
        public Builder averageConfidence(double averageConfidence) { this.averageConfidence = averageConfidence; return this; }
        public Builder categoryAverages(Map<String, Double> categoryAverages) { this.categoryAverages = categoryAverages; return this; }

        public UserStatsResponse build() {
            return new UserStatsResponse(totalInterviews, averageScore, averageConfidence, categoryAverages);
        }
    }
}
