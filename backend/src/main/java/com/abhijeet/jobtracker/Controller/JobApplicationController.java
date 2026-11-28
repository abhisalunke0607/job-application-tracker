package com.abhijeet.jobtracker.Controller;

import com.abhijeet.jobtracker.Entity.ApplicationStatus;
import com.abhijeet.jobtracker.Service.JobApplicationService;
import com.abhijeet.jobtracker.dto.DashboardStats;
import com.abhijeet.jobtracker.dto.JobApplicationRequest;
import com.abhijeet.jobtracker.dto.JobApplicationResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class JobApplicationController {

    private final JobApplicationService service;

    @GetMapping
    public List<JobApplicationResponse> getAll(@RequestParam(required = false) ApplicationStatus status) {
        return service.getAll(status);
    }

    @GetMapping("/{id}")
    public JobApplicationResponse getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public JobApplicationResponse create(@Valid @RequestBody JobApplicationRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public JobApplicationResponse update(@PathVariable Long id, @Valid @RequestBody JobApplicationRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @GetMapping("/stats")
    public DashboardStats getStats() {
        return service.getStats();
    }
}