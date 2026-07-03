package com.aiinterview.platform.dto;

import java.util.UUID;

public class CandidateSummaryResponse {
    private UUID userId;
    private String firstName;
    private String lastName;
    private String email;
    private Integer resumeAtsScore;
    private String resumeFileName;
    private long interviewCount;
    private double averageInterviewScore;
    private int placementReadinessScore;

    public CandidateSummaryResponse() {}

    public CandidateSummaryResponse(UUID userId, String firstName, String lastName, String email, 
                                    Integer resumeAtsScore, String resumeFileName, long interviewCount, 
                                    double averageInterviewScore, int placementReadinessScore) {
        this.userId = userId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.resumeAtsScore = resumeAtsScore;
        this.resumeFileName = resumeFileName;
        this.interviewCount = interviewCount;
        this.averageInterviewScore = averageInterviewScore;
        this.placementReadinessScore = placementReadinessScore;
    }

    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public Integer getResumeAtsScore() { return resumeAtsScore; }
    public void setResumeAtsScore(Integer resumeAtsScore) { this.resumeAtsScore = resumeAtsScore; }

    public String getResumeFileName() { return resumeFileName; }
    public void setResumeFileName(String resumeFileName) { this.resumeFileName = resumeFileName; }

    public long getInterviewCount() { return interviewCount; }
    public void setInterviewCount(long interviewCount) { this.interviewCount = interviewCount; }

    public double getAverageInterviewScore() { return averageInterviewScore; }
    public void setAverageInterviewScore(double averageInterviewScore) { this.averageInterviewScore = averageInterviewScore; }

    public int getPlacementReadinessScore() { return placementReadinessScore; }
    public void setPlacementReadinessScore(int placementReadinessScore) { this.placementReadinessScore = placementReadinessScore; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private UUID userId;
        private String firstName;
        private String lastName;
        private String email;
        private Integer resumeAtsScore;
        private String resumeFileName;
        private long interviewCount;
        private double averageInterviewScore;
        private int placementReadinessScore;

        public Builder userId(UUID userId) { this.userId = userId; return this; }
        public Builder firstName(String firstName) { this.firstName = firstName; return this; }
        public Builder lastName(String lastName) { this.lastName = lastName; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Builder resumeAtsScore(Integer resumeAtsScore) { this.resumeAtsScore = resumeAtsScore; return this; }
        public Builder resumeFileName(String resumeFileName) { this.resumeFileName = resumeFileName; return this; }
        public Builder interviewCount(long interviewCount) { this.interviewCount = interviewCount; return this; }
        public Builder averageInterviewScore(double averageInterviewScore) { this.averageInterviewScore = averageInterviewScore; return this; }
        public Builder placementReadinessScore(int placementReadinessScore) { this.placementReadinessScore = placementReadinessScore; return this; }

        public CandidateSummaryResponse build() {
            return new CandidateSummaryResponse(userId, firstName, lastName, email, resumeAtsScore, resumeFileName, interviewCount, averageInterviewScore, placementReadinessScore);
        }
    }
}
