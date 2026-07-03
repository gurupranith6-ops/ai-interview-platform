package com.aiinterview.platform.repository;

import com.aiinterview.platform.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ResumeRepository extends JpaRepository<Resume, UUID> {
    List<Resume> findByUserIdOrderByUploadedAtDesc(UUID userId);
    Optional<Resume> findFirstByUserIdOrderByUploadedAtDesc(UUID userId);
}
