package com.EsdProject.repo;

import com.EsdProject.model.Domain;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DomainRepository extends JpaRepository<Domain, Long> {
    Optional<Domain> findByName(String name);

    List<Domain> findByNameIn(List<String> names);

}
