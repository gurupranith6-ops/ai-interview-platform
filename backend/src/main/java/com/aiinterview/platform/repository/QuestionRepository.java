package com.aiinterview.platform.repository;

import com.aiinterview.platform.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface QuestionRepository extends JpaRepository<Question, UUID> {
    List<Question> findByInterviewIdOrderByOrderIndexAsc(UUID interviewId);
    int countByInterviewId(UUID interviewId);
}
