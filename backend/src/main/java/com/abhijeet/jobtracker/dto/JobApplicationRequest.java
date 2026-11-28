package com.abhijeet.jobtracker.dto;

import com.abhijeet.jobtracker.Entity.ApplicationStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record JobApplicationRequest(@NotBlank String companyName,
                                    @NotBlank String jobTitle,
                                    String location,
                                    String jobUrl,
                                    ApplicationStatus status,
                                    LocalDate appliedDate,
                                    LocalDate interviewDate,
                                    @Size(max = 2000) String notes) {
}
