package com.aiinterview.platform.service;

import com.aiinterview.platform.dto.CandidateSummaryResponse;
import java.util.List;

public interface AdminService {
    List<CandidateSummaryResponse> getCandidatesList();
}
