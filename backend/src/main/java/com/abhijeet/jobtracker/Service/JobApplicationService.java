package com.abhijeet.jobtracker.Service;

import com.abhijeet.jobtracker.Entity.ApplicationStatus;
import com.abhijeet.jobtracker.Entity.JobApplication;
import com.abhijeet.jobtracker.Entity.User;
import com.abhijeet.jobtracker.Repository.JobApplicationRepository;
import com.abhijeet.jobtracker.Repository.UserRepository;
import com.abhijeet.jobtracker.dto.DashboardStats;
import com.abhijeet.jobtracker.dto.JobApplicationRequest;
import com.abhijeet.jobtracker.dto.JobApplicationResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class JobApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    // Temporary: replaced by the logged-in user in the JWT step
    private User currentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow();
    }

    public List<JobApplicationResponse> getAll(ApplicationStatus status) {
        User user = currentUser();
        List<JobApplication> list = (status == null)
                ? applicationRepository.findByUser(user)
                : applicationRepository.findByUserAndStatus(user, status);
        return list.stream().map(JobApplicationResponse::from).toList();
    }

    public JobApplicationResponse getById(Long id) {
        return JobApplicationResponse.from(findOwned(id));
    }

    public JobApplicationResponse create(JobApplicationRequest req) {
        JobApplication app = JobApplication.builder().user(currentUser()).build();
        apply(app, req);
        return JobApplicationResponse.from(applicationRepository.save(app));
    }

    public JobApplicationResponse update(Long id, JobApplicationRequest req) {
        JobApplication app = findOwned(id);
        apply(app, req);
        return JobApplicationResponse.from(applicationRepository.save(app));
    }

    public void delete(Long id) {
        applicationRepository.delete(findOwned(id));
    }

    private JobApplication findOwned(Long id) {
        return applicationRepository.findByIdAndUser(id, currentUser())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
    }

    private void apply(JobApplication app, JobApplicationRequest req) {
        app.setCompanyName(req.companyName());
        app.setJobTitle(req.jobTitle());
        app.setLocation(req.location());
        app.setJobUrl(req.jobUrl());
        app.setStatus(req.status());
        app.setAppliedDate(req.appliedDate());
        app.setInterviewDate(req.interviewDate());
        app.setNotes(req.notes());
    }

    public DashboardStats getStats() {
        User user = currentUser();
        Map<ApplicationStatus, Long> byStatus = new EnumMap<>(ApplicationStatus.class);
        long total = 0;
        for (ApplicationStatus s : ApplicationStatus.values()) {
            long count = applicationRepository.countByUserAndStatus(user, s);
            byStatus.put(s, count);
            total += count;
        }
        return new DashboardStats(total, byStatus);
    }
}
