package com.shantanu.issuetrackerapp.model;

import com.shantanu.issuetrackerapp.enums.Status;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Issue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String title;
    private String description;
    private String assignee;
    private String priority;
    private Long createdAt;
    @Enumerated(EnumType.STRING)
    private Status status;
}
