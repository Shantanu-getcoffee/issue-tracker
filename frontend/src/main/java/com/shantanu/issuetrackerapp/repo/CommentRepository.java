package com.shantanu.issuetrackerapp.repo;

import com.shantanu.issuetrackerapp.model.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByIssueIdOrderByTimestampAsc(int issueId);
}
