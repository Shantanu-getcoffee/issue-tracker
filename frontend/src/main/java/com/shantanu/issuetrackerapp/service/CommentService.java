package com.shantanu.issuetrackerapp.service;

import com.shantanu.issuetrackerapp.model.Comment;
import com.shantanu.issuetrackerapp.model.Issue;
import com.shantanu.issuetrackerapp.repo.CommentRepository;
import com.shantanu.issuetrackerapp.repo.IssueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class CommentService {

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private CommentRepository commentRepository;

    public void addComment(int issueId,
                                        Map<String, String> body,
                                        Principal principal) {
        String message = body.get("message");
        Issue issue = issueRepository.findById(issueId).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Issue not found"));

        Comment comment = new Comment();
        comment.setIssue(issue);
        comment.setUsername(principal.getName());
        comment.setMessage(message);
        comment.setTimestamp(System.currentTimeMillis());
        commentRepository.save(comment);

    }

    public List<Comment> getComments(int issueId) {
        return commentRepository.findByIssueIdOrderByTimestampAsc(issueId);
    }

    public boolean deleteComment(Long commentId,Principal principal) {
        Optional<Comment> comment = commentRepository.findById(commentId);
        if(comment.isPresent()){
            if(!comment.get().getUsername().equals(principal.getName())) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN);
            }
            commentRepository.delete(comment.get());
            return true;
        }
        return false;
    }


}
