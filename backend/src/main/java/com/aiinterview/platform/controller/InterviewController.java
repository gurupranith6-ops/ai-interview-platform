package com.aiinterview.platform.controller;

import com.aiinterview.platform.dto.GenerateInterviewRequest;
import com.aiinterview.platform.dto.InterviewResponse;
import com.aiinterview.platform.dto.InterviewReportResponse;
import com.aiinterview.platform.dto.InterviewSummaryResponse;
import com.aiinterview.platform.dto.SubmitInterviewRequest;
import com.aiinterview.platform.dto.UserStatsResponse;
import com.aiinterview.platform.service.InterviewService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/interviews")
public class InterviewController {

    @Autowired
    private InterviewService interviewService;

    @GetMapping("/stats")
    public ResponseEntity<UserStatsResponse> getStats(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(interviewService.getUserStats(userDetails.getUsername()));
    }

    @GetMapping
    public ResponseEntity<List<InterviewSummaryResponse>> getHistory(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(interviewService.getUserHistory(userDetails.getUsername()));
    }

    @PostMapping("/generate")
    public ResponseEntity<InterviewResponse> generateInterview(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody GenerateInterviewRequest request) {
        if (userDetails == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(interviewService.generateInterview(userDetails.getUsername(), request));
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<Map<String, String>> submitInterview(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable("id") UUID id,
            @Valid @RequestBody SubmitInterviewRequest request) {
        if (userDetails == null) {
            return ResponseEntity.status(401).build();
        }
        interviewService.submitAnswers(userDetails.getUsername(), id, request);
        
        Map<String, String> response = new HashMap<>();
        response.put("message", "Answers submitted successfully");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/evaluate")
    public ResponseEntity<InterviewReportResponse> evaluateInterview(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable("id") UUID id) {
        if (userDetails == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(interviewService.evaluateInterview(userDetails.getUsername(), id));
    }

    @GetMapping("/{id}/report")
    public ResponseEntity<InterviewReportResponse> getReport(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable("id") UUID id) {
        if (userDetails == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(interviewService.getInterviewReport(userDetails.getUsername(), id));
    }
}
