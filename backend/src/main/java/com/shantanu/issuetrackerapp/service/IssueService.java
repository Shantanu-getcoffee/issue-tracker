package com.shantanu.issuetrackerapp.service;

import com.shantanu.issuetrackerapp.DTO.IssueDTO;
import com.shantanu.issuetrackerapp.enums.Status;
import com.shantanu.issuetrackerapp.model.Issue;
import com.shantanu.issuetrackerapp.repo.IssueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;
import java.util.Optional;

@Service
public class IssueService {

    @Autowired
    private IssueRepository issueRepository;

    public void save(IssueDTO issueDTO) {
        Issue issue = new Issue();
        issue.setDescription(issueDTO.getDescription());
        issue.setTitle(issueDTO.getTitle());
        issue.setAssignee(issueDTO.getAssignee());
        issue.setPriority(issueDTO.getPriority());
        issue.setCreatedAt(System.currentTimeMillis());
        if (issueDTO.getStatus() != null) {
            issue.setStatus(issueDTO.getStatus());
        } else {
            issue.setStatus(Status.OPEN); // Default value
        }
        issueRepository.save(issue);
    }

    public List<Issue> findAllByCreatedAt() {
        return issueRepository.findAllByOrderByCreatedAtDesc();
    }

    public ResponseEntity<?> getIssueById(int id) {
        return ResponseEntity.ok(issueRepository.findById(id));
    }

    public Issue updateIssue(int id, Issue updatedIssue) {
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Issue not found"));

        issue.setTitle(updatedIssue.getTitle());
        issue.setDescription(updatedIssue.getDescription());
        issue.setAssignee(updatedIssue.getAssignee());
        issue.setPriority(updatedIssue.getPriority());
        issue.setStatus(updatedIssue.getStatus());
        return issueRepository.save(issue);
    }



}
