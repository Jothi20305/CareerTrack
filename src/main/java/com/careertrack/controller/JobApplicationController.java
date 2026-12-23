
package com.careertrack.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.careertrack.entity.JobApplication;
import com.careertrack.repository.JobApplicationRepository;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class JobApplicationController {

    private final JobApplicationRepository repository;

    public JobApplicationController(JobApplicationRepository repository) {
        this.repository = repository;
    }

    // Get all job applications
    @GetMapping
    public List<JobApplication> getAllApplications() {
        return repository.findAll();
    }
    
        // Get a job application by ID
    @GetMapping("/{id}")
    public JobApplication getApplicationById(@PathVariable Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Application not found"));
    }
    
    // Search applications by company name
    @GetMapping("/search")
    public List<JobApplication> searchApplications(
            @RequestParam String company) {

        return repository.findByCompanyNameContainingIgnoreCase(company);
    }

    // Filter applications by status
    @GetMapping("/filter")
    public List<JobApplication> filterApplications(
            @RequestParam String status) {

        return repository.findByStatusIgnoreCase(status);
    }

    // Add a new job application
    @PostMapping
public JobApplication createApplication(
        @Valid @RequestBody JobApplication application) {
    return repository.save(application);
}

    // Update an existing job application
@PutMapping("/{id}")
public JobApplication updateApplication(
        @PathVariable Long id,
        @Valid @RequestBody JobApplication updatedApplication) {

    JobApplication existingApplication = repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Application not found"));

    existingApplication.setCompanyName(updatedApplication.getCompanyName());
    existingApplication.setJobRole(updatedApplication.getJobRole());
    existingApplication.setApplicationDate(updatedApplication.getApplicationDate());
    existingApplication.setStatus(updatedApplication.getStatus());
    existingApplication.setJobDescription(updatedApplication.getJobDescription());

    return repository.save(existingApplication);
}
    
    // Delete a job application
    @DeleteMapping("/{id}")
    public String deleteApplication(@PathVariable Long id) {

        repository.deleteById(id);

        return "Application deleted successfully!";
    }
}
