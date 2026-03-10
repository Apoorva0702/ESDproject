package com.EsdProject.repo;

import com.EsdProject.model.Specialisation;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SpecialisationRepository extends JpaRepository<Specialisation, Long> {
    Optional<Specialisation> findByName(String name);

    List<Specialisation> findByNameIn(List<String> names);

}
