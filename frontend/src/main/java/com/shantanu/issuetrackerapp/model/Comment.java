package com.shantanu.issuetrackerapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Comment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;
    private String username; // Or userId/email depending on auth
    private Long timestamp;

    @ManyToOne
    @JoinColumn(name = "issue_id")
    private Issue issue;

}
