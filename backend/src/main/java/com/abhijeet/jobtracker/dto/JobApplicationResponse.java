package com.abhijeet.jobtracker.dto;

import com.abhijeet.jobtracker.Entity.ApplicationStatus;
import com.abhijeet.jobtracker.Entity.JobApplication;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record JobApplicationResponse(Long id,
                                     String companyName,
                                     String jobTitle,
                                     String location,
                                     String jobUrl,
                                     ApplicationStatus status,
                                     LocalDate appliedDate,
                                     LocalDate interviewDate,
                                     String notes,
                                     LocalDateTime createdAt) {
    public static JobApplicationResponse from(JobApplication a) {
        return new JobApplicationResponse(a.getId(), a.getCompanyName(), a.getJobTitle(),
                a.getLocation(), a.getJobUrl(), a.getStatus(), a.getAppliedDate(),
                a.getInterviewDate(), a.getNotes(), a.getCreatedAt());
    }
}


