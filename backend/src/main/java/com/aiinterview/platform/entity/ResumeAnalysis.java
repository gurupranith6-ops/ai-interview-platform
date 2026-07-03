package com.aiinterview.platform.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "resume_analyses")
public class ResumeAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "resume_id", nullable = false, unique = true)
    private Resume resume;

    @Column(name = "ats_score")
    private Integer atsScore;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Column(name = "missing_skills", columnDefinition = "TEXT")
    private String missingSkills; // JSON array

    @Column(columnDefinition = "TEXT")
    private String strengths; // JSON array

    @Column(columnDefinition = "TEXT")
    private String weaknesses; // JSON array

    @Column(columnDefinition = "TEXT")
    private String suggestions; // JSON array

    @Column(name = "analyzed_at", nullable = false)
    private LocalDateTime analyzedAt;

    public ResumeAnalysis() {}

    public ResumeAnalysis(UUID id, Resume resume, Integer atsScore, String summary, String missingSkills, String strengths, String weaknesses, String suggestions, LocalDateTime analyzedAt) {
        this.id = id;
        this.resume = resume;
        this.atsScore = atsScore;
        this.summary = summary;
        this.missingSkills = missingSkills;
        this.strengths = strengths;
        this.weaknesses = weaknesses;
        this.suggestions = suggestions;
        this.analyzedAt = analyzedAt;
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Resume getResume() { return resume; }
    public void setResume(Resume resume) { this.resume = resume; }

    public Integer getAtsScore() { return atsScore; }
    public void setAtsScore(Integer atsScore) { this.atsScore = atsScore; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public String getMissingSkills() { return missingSkills; }
    public void setMissingSkills(String missingSkills) { this.missingSkills = missingSkills; }

    public String getStrengths() { return strengths; }
    public void setStrengths(String strengths) { this.strengths = strengths; }

    public String getWeaknesses() { return weaknesses; }
    public void setWeaknesses(String weaknesses) { this.weaknesses = weaknesses; }

    public String getSuggestions() { return suggestions; }
    public void setSuggestions(String suggestions) { this.suggestions = suggestions; }

    public LocalDateTime getAnalyzedAt() { return analyzedAt; }
    public void setAnalyzedAt(LocalDateTime analyzedAt) { this.analyzedAt = analyzedAt; }

    @PrePersist
    protected void onCreate() {
        analyzedAt = LocalDateTime.now();
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private UUID id;
        private Resume resume;
        private Integer atsScore;
        private String summary;
        private String missingSkills;
        private String strengths;
        private String weaknesses;
        private String suggestions;
        private LocalDateTime analyzedAt;

        public Builder id(UUID id) { this.id = id; return this; }
        public Builder resume(Resume resume) { this.resume = resume; return this; }
        public Builder atsScore(Integer atsScore) { this.atsScore = atsScore; return this; }
        public Builder summary(String summary) { this.summary = summary; return this; }
        public Builder missingSkills(String missingSkills) { this.missingSkills = missingSkills; return this; }
        public Builder strengths(String strengths) { this.strengths = strengths; return this; }
        public Builder weaknesses(String weaknesses) { this.weaknesses = weaknesses; return this; }
        public Builder suggestions(String suggestions) { this.suggestions = suggestions; return this; }
        public Builder analyzedAt(LocalDateTime analyzedAt) { this.analyzedAt = analyzedAt; return this; }

        public ResumeAnalysis build() {
            return new ResumeAnalysis(id, resume, atsScore, summary, missingSkills, strengths, weaknesses, suggestions, analyzedAt);
        }
    }
}
