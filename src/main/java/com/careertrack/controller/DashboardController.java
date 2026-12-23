package com.careertrack.controller;

import com.careertrack.repository.JobApplicationRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final JobApplicationRepository repository;


    public DashboardController(JobApplicationRepository repository) {
        this.repository = repository;
    }

    // Get dashboard statistics
    @GetMapping("/stats")
    public Map<String, Long> getDashboardStats() {

        Map<String, Long> stats = new LinkedHashMap<>();

        stats.put("totalApplications", repository.count());
        stats.put("applied", repository.countByStatus("Applied"));
        stats.put("interview", repository.countByStatus("Interview"));
        stats.put("rejected", repository.countByStatus("Rejected"));
        stats.put("selected", repository.countByStatus("Selected"));

        return stats;
    }
}