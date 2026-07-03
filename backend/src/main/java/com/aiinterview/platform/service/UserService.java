package com.aiinterview.platform.service;

import com.aiinterview.platform.dto.ProfileUpdateRequest;
import com.aiinterview.platform.dto.UserResponse;

public interface UserService {
    UserResponse updateProfile(String email, ProfileUpdateRequest updateRequest);
}
