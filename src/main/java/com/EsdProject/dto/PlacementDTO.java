package com.EsdProject.dto;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlacementDTO {

    private Long id;
    private String companyName;
    private String profileDescription;
    private Double minGrade;
    private Integer maxIntake;

    private List<Long> domainIds;
    private List<Long> specialisationIds;

    private List<String> domainNames;
    private List<String> specialisationNames;

    private List<String> domainDisplay;
    private List<String> specialisationDisplay;

    public List<Long> getSpecialisationIds() {
        return specialisationIds;
    }

    public void setSpecialisationIds(List<Long> specialisationIds) {
        this.specialisationIds = specialisationIds;
    }
}
