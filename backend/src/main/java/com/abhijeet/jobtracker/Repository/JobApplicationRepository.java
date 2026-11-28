package com.abhijeet.jobtracker.Repository;

import com.abhijeet.jobtracker.Entity.ApplicationStatus;
import com.abhijeet.jobtracker.Entity.JobApplication;
import com.abhijeet.jobtracker.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface JobApplicationRepository extends JpaRepository<JobApplication,Long> {
    List<JobApplication> findByUser(User user);
    List<JobApplication> findByUserAndStatus(User user, ApplicationStatus status);
    Optional<JobApplication> findByIdAndUser(Long id, User user);
    long countByUserAndStatus(User user, ApplicationStatus status);
}
