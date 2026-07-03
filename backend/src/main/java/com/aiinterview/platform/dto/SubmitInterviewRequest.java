package com.aiinterview.platform.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public class SubmitInterviewRequest {

    @NotEmpty(message = "Submission must contain answers")
    @Valid
    private List<AnswerSubmission> answers;

    public SubmitInterviewRequest() {}

    public SubmitInterviewRequest(List<AnswerSubmission> answers) {
        this.answers = answers;
    }

    public List<AnswerSubmission> getAnswers() { return answers; }
    public void setAnswers(List<AnswerSubmission> answers) { this.answers = answers; }
}
