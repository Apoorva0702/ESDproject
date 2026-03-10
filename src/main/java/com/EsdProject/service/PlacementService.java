package com.EsdProject.service;

import com.EsdProject.dto.PlacementDTO;
import com.EsdProject.mapper.PlacementMapper;
import com.EsdProject.model.Domain;
import com.EsdProject.model.Grade;
import com.EsdProject.model.Placement;
import com.EsdProject.model.Specialisation;
import com.EsdProject.model.PlacementFilter;
import com.EsdProject.repo.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PlacementService {

    private final PlacementRepository placementRepository;
    private final DomainRepository domainRepository;
    private final SpecialisationRepository specialisationRepository;
    private final GradeRepository gradeRepository;
    private final PlacementMapper placementMapper;
    private final PlacementFilterRepository filterRepository;

    @Transactional
    public PlacementDTO createPlacement(PlacementDTO placementDTO) {

        Placement placement = placementMapper.toEntity(placementDTO);
        placementRepository.save(placement);

        List<Domain> domainList = getDomainsByIds(placementDTO.getDomainIds());
        List<Specialisation> specList = getSpecsByIds(placementDTO.getSpecialisationIds());

        List<PlacementFilter> filters = createFilters(placement, domainList, specList);
        filterRepository.saveAll(filters);

        placement.setFilters(filters);

        return placementMapper.toDTO(placement);
    }

    @Transactional
    public PlacementDTO updatePlacement(PlacementDTO placementDTO) {

        Placement placement = placementRepository.findById(placementDTO.getId())
                .orElseThrow(() -> new RuntimeException("Placement not found"));

        placement.setCompanyName(placementDTO.getCompanyName());
        placement.setProfileDescription(placementDTO.getProfileDescription());
        placement.setMinGrade(placementDTO.getMinGrade());
        placement.setMaxIntake(placementDTO.getMaxIntake());

        List<Domain> domainList = getDomainsByIds(placementDTO.getDomainIds());
        List<Specialisation> specList = getSpecsByIds(placementDTO.getSpecialisationIds());

        List<PlacementFilter> newFilters = createFilters(placement, domainList, specList);

        placement.getFilters().clear();

        placement.getFilters().addAll(newFilters);

        placementRepository.save(placement);

        return placementMapper.toDTO(placement);
    }

    private List<Domain> getDomainsByIds(List<Long> ids) {
        if (ids == null || ids.isEmpty())
            return new ArrayList<>();
        return domainRepository.findAllById(ids);
    }

    private List<Specialisation> getSpecsByIds(List<Long> ids) {
        if (ids == null || ids.isEmpty())
            return new ArrayList<>();
        return specialisationRepository.findAllById(ids);
    }

    private List<PlacementFilter> createFilters(Placement placement,
            List<Domain> domains,
            List<Specialisation> specialisations) {

        List<PlacementFilter> list = new ArrayList<>();

        // Both domain + specialisation selected
        if (!domains.isEmpty() && !specialisations.isEmpty()) {
            for (Domain d : domains) {
                for (Specialisation s : specialisations) {
                    list.add(PlacementFilter.builder()
                            .placement(placement)
                            .domain(d)
                            .specialisation(s)
                            .build());
                }
            }
        }

        else if (!domains.isEmpty()) {
            for (Domain d : domains) {
                list.add(PlacementFilter.builder()
                        .placement(placement)
                        .domain(d)
                        .build());
            }
        }
        // Only specialisation selected
        else if (!specialisations.isEmpty()) {
            for (Specialisation s : specialisations) {
                list.add(PlacementFilter.builder()
                        .placement(placement)
                        .specialisation(s)
                        .build());
            }
        }

        return list;
    }

    public List<PlacementDTO> getAllPlacements() {
        return placementRepository.findAll().stream()
                .map(placementMapper::toDTO)
                .collect(Collectors.toList());
    }

    public PlacementDTO getPlacementById(Long id) {
        return placementRepository.findById(id)
                .map(placementMapper::toDTO)
                .orElseThrow(
                        () -> new com.EsdProject.exception.ResourceNotFoundException("no offer exists with that id"));
    }

    public List<Domain> getAllDomains() {
        return domainRepository.findAll();
    }

    public List<Specialisation> getAllSpecialisations() {
        return specialisationRepository.findAll();
    }

    public List<Grade> getAllGrades() {
        return gradeRepository.findAll();
    }
}
