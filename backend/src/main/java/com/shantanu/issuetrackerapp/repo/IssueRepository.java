package com.shantanu.issuetrackerapp.repo;

import com.shantanu.issuetrackerapp.enums.Status;
import com.shantanu.issuetrackerapp.model.Issue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.scheduling.config.Task;

import java.util.List;

public interface IssueRepository extends JpaRepository<Issue, Integer> {
    List<Issue> findAllByOrderByCreatedAtDesc();
    List<Issue> findByAssignee(String assignee);
    List<Issue> findByStatus(Status status);
    List<Issue> findByPriority(String priority);
    List<Issue> findByAssigneeAndStatus(String assignee, String status);
}
