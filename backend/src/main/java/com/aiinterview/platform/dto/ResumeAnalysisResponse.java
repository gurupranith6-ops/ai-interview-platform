package com.aiinterview.platform.dto;

import java.time.LocalDateTime;

public class ResumeAnalysisResponse {
    private Integer atsScore;
    private String summary;
    private String strengths;
    private String weaknesses;
    private String missingSkills;
    private String suggestions;
    private String fileName;
    private LocalDateTime uploadedAt;

    public ResumeAnalysisResponse() {}

    public ResumeAnalysisResponse(Integer atsScore, String summary, String strengths, String weaknesses, String missingSkills, String suggestions, String fileName, LocalDateTime uploadedAt) {
        this.atsScore = atsScore;
        this.summary = summary;
        this.strengths = strengths;
        this.weaknesses = weaknesses;
        this.missingSkills = missingSkills;
        this.suggestions = suggestions;
        this.fileName = fileName;
        this.uploadedAt = uploadedAt;
    }

    public Integer getAtsScore() { return atsScore; }
    public void setAtsScore(Integer atsScore) { this.atsScore = atsScore; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public String getStrengths() { return strengths; }
    public void setStrengths(String strengths) { this.strengths = strengths; }

    public String getWeaknesses() { return weaknesses; }
    public void setWeaknesses(String weaknesses) { this.weaknesses = weaknesses; }

    public String getMissingSkills() { return missingSkills; }
    public void setMissingSkills(String missingSkills) { this.missingSkills = missingSkills; }

    public String getSuggestions() { return suggestions; }
    public void setSuggestions(String suggestions) { this.suggestions = suggestions; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public LocalDateTime getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private Integer atsScore;
        private String summary;
        private String strengths;
        private String weaknesses;
        private String missingSkills;
        private String suggestions;
        private String fileName;
        private LocalDateTime uploadedAt;

        public Builder atsScore(Integer atsScore) { this.atsScore = atsScore; return this; }
        public Builder summary(String summary) { this.summary = summary; return this; }
        public Builder strengths(String strengths) { this.strengths = strengths; return this; }
        public Builder weaknesses(String weaknesses) { this.weaknesses = weaknesses; return this; }
        public Builder missingSkills(String missingSkills) { this.missingSkills = missingSkills; return this; }
        public Builder suggestions(String suggestions) { this.suggestions = suggestions; return this; }
        public Builder fileName(String fileName) { this.fileName = fileName; return this; }
        public Builder uploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; return this; }

        public ResumeAnalysisResponse build() {
            return new ResumeAnalysisResponse(atsScore, summary, strengths, weaknesses, missingSkills, suggestions, fileName, uploadedAt);
        }
    }
}
