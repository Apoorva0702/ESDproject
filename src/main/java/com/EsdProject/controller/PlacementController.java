package com.EsdProject.controller;

import com.EsdProject.dto.PlacementDTO;
import com.EsdProject.model.Domain;
import com.EsdProject.model.Grade;
import com.EsdProject.model.Specialisation;
import com.EsdProject.service.PlacementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class PlacementController {

    private final PlacementService placementService;




    @PostMapping("/placements/createoffer")
    public ResponseEntity<PlacementDTO> createPlacement(@RequestBody PlacementDTO placementDTO) {
        return ResponseEntity.ok(placementService.createPlacement(placementDTO));
    }

    @PutMapping("/placements/updateoffer")
    public ResponseEntity<PlacementDTO> updatePlacement(@RequestBody PlacementDTO placementDTO) {
        PlacementDTO updatedPlacement = placementService.updatePlacement(placementDTO);
        if (updatedPlacement != null) {
            return ResponseEntity.ok(updatedPlacement);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/placements/showoffers")
    public ResponseEntity<List<PlacementDTO>> getAllPlacements() {
        return ResponseEntity.ok(placementService.getAllPlacements());
    }

    @GetMapping("/placements/{id}")
    public ResponseEntity<?> getPlacementById(@PathVariable Long id) {
        try {
            PlacementDTO placement = placementService.getPlacementById(id);
            return ResponseEntity.ok(placement);
        } catch (com.EsdProject.exception.ResourceNotFoundException ex) {
            return ResponseEntity.status(org.springframework.http.HttpStatus.NOT_FOUND)
                    .body(ex.getMessage());
        }
    }

    @GetMapping("/domains")
    public ResponseEntity<List<Domain>> getAllDomains() {
        return ResponseEntity.ok(placementService.getAllDomains());
    }

    @GetMapping("/specialisations")
    public ResponseEntity<List<Specialisation>> getAllSpecialisations() {
        return ResponseEntity.ok(placementService.getAllSpecialisations());
    }

    @GetMapping("/grades")
    public ResponseEntity<List<Grade>> getAllGrades() {
        return ResponseEntity.ok(placementService.getAllGrades());
    }
}
