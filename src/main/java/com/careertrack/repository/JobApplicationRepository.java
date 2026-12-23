
package com.careertrack.repository;

import com.careertrack.entity.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    // Count applications by status
    long countByStatus(String status);

    // Search applications by company name
    List<JobApplication> findByCompanyNameContainingIgnoreCase(String companyName);

    // Filter applications by status
    List<JobApplication> findByStatusIgnoreCase(String status);

}
