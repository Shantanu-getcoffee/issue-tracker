package com.shantanu.issuetrackerapp.DTO;

import com.shantanu.issuetrackerapp.enums.Status;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class IssueDTO {
    private String title;
    private String description;
    private String assignee;
    private String priority;
    private Status status;
}
