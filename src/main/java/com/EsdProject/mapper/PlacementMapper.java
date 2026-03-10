package com.EsdProject.mapper;

import com.EsdProject.dto.PlacementDTO;

import com.EsdProject.model.Placement;
import com.EsdProject.model.PlacementFilter;
import com.EsdProject.model.Domain;
import com.EsdProject.model.Specialisation;
import org.springframework.stereotype.Component;

import java.util.Objects;
import java.util.stream.Collectors;

@Component
public class PlacementMapper {

    public PlacementDTO toDTO(Placement placement) {
        if (placement == null) {
            return null;
        }
        PlacementDTO dto = new PlacementDTO();
        dto.setId(placement.getId());
        dto.setCompanyName(placement.getCompanyName());
        dto.setProfileDescription(placement.getProfileDescription());
        dto.setMinGrade(placement.getMinGrade());
        dto.setMaxIntake(placement.getMaxIntake());

        if (placement.getFilters() != null) {
            dto.setDomainNames(placement.getFilters().stream()
                    .map(PlacementFilter::getDomain)
                    .filter(Objects::nonNull)
                    .map(Domain::getName)
                    .distinct()
                    .collect(Collectors.toList()));

            dto.setDomainIds(placement.getFilters().stream()
                    .map(PlacementFilter::getDomain)
                    .filter(Objects::nonNull)
                    .map(Domain::getId)
                    .distinct()
                    .collect(Collectors.toList()));

            dto.setSpecialisationNames(placement.getFilters().stream()
                    .map(PlacementFilter::getSpecialisation)
                    .filter(Objects::nonNull)
                    .map(Specialisation::getName)
                    .distinct()
                    .collect(Collectors.toList()));

            dto.setSpecialisationIds(placement.getFilters().stream()
                    .map(PlacementFilter::getSpecialisation)
                    .filter(Objects::nonNull)
                    .map(Specialisation::getId)
                    .distinct()
                    .collect(Collectors.toList()));
        }
        return dto;
    }

    public Placement toEntity(PlacementDTO dto) {
        Placement p = new Placement();
        p.setId(dto.getId());
        p.setCompanyName(dto.getCompanyName());
        p.setProfileDescription(dto.getProfileDescription());
        p.setMinGrade(dto.getMinGrade());
        p.setMaxIntake(dto.getMaxIntake());
        return p;
    }
}
