package com.shantanu.issuetrackerapp.controller;

import com.shantanu.issuetrackerapp.model.Comment;
import com.shantanu.issuetrackerapp.repo.CommentRepository;
import com.shantanu.issuetrackerapp.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/issues/{issueId}/comments")
public class CommentController {

    @Autowired
    private CommentService commentService;

    @PostMapping
    public ResponseEntity<?> addComment(@PathVariable Integer issueId,
                                        @RequestBody Map<String,String> body,
                                        Principal principal) {
        commentService.addComment(issueId, body, principal);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Comment>> getComments(@PathVariable Integer issueId){
        return ResponseEntity.ok(commentService.getComments(issueId));
    }

    @DeleteMapping("/{commentId}")
    public ResponseEntity<String> deleteComment(@PathVariable Long commentId,Principal principal) {
        boolean deleted = commentService.deleteComment(commentId,principal);
        if(deleted){
            return ResponseEntity.ok("Comment deleted");
        }
        else{
            return ResponseEntity.status(404).body("Comment not deleted");
        }
    }
}
