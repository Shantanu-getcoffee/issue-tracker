package com.shantanu.issuetrackerapp.controller;

import com.shantanu.issuetrackerapp.DTO.IssueDTO;
import com.shantanu.issuetrackerapp.enums.Status;
import com.shantanu.issuetrackerapp.model.Issue;
import com.shantanu.issuetrackerapp.repo.IssueRepository;
import com.shantanu.issuetrackerapp.service.IssueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class IssueController {

    @Autowired
    private IssueService issueService;

    @Autowired
    private IssueRepository issueRepository;

    @PostMapping("/issues/create")
    public ResponseEntity<?> createIssue(@RequestBody IssueDTO issueDTO) {
        issueService.save(issueDTO);
        return ResponseEntity.ok("Successfully created issue");
    }

//    @GetMapping("/issues")
//    public ResponseEntity<?> getAllIssues() {
//        return ResponseEntity.ok(issueService.findAllByCreatedAt());
//    }

    @GetMapping("/issues/{id}")
    public ResponseEntity<?> getIssueById(@PathVariable int id) {
        return issueService.getIssueById(id);
    }

    @PutMapping("/issues/{id}")
    public ResponseEntity<?> updateIssue(@PathVariable int id, @RequestBody Issue updatedIssue) {
        try {
            return ResponseEntity.ok(issueService.updateIssue(id, updatedIssue));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @DeleteMapping("/issues/{id}")
    public ResponseEntity<?> deleteIssue(@PathVariable int id) {
        if (!issueRepository.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Issue not found");
        }
        issueRepository.deleteById(id);
        return ResponseEntity.ok("Issue deleted");
    }

    @GetMapping("/issues")
    public List<Issue> getIssuesByStatus(@RequestParam(required = false) Status status) {
        if (status != null) {
            try {
                return issueRepository.findByStatus(status);
            } catch (IllegalArgumentException e) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid status value");
            }
        }
        return issueRepository.findAll();
    }




}
