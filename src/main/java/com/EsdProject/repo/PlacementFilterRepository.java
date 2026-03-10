package com.EsdProject.repo;

import com.EsdProject.model.PlacementFilter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlacementFilterRepository extends JpaRepository<PlacementFilter, Long> {
    void deleteByPlacementId(Long id);
}
