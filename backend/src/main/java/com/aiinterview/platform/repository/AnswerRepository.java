package com.aiinterview.platform.repository;

import com.aiinterview.platform.entity.Answer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface AnswerRepository extends JpaRepository<Answer, UUID> {
    Optional<Answer> findByQuestionId(UUID questionId);

    @Query("SELECT AVG(a.score) FROM Answer a JOIN a.question q JOIN q.interview i WHERE i.user.id = :userId")
    Double getAverageScoreByUserId(@Param("userId") UUID userId);

    @Query("SELECT AVG(a.confidenceScore) FROM Answer a JOIN a.question q JOIN q.interview i WHERE i.user.id = :userId")
    Double getAverageConfidenceByUserId(@Param("userId") UUID userId);

    @Query("SELECT q.category, AVG(cast(a.score as double)) FROM Answer a JOIN a.question q JOIN q.interview i WHERE i.user.id = :userId GROUP BY q.category")
    List<Object[]> getCategoryAveragesByUserId(@Param("userId") UUID userId);
}
