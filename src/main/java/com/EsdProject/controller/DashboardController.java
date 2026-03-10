package com.EsdProject.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

import lombok.extern.slf4j.Slf4j;

@RestController
@Slf4j
public class DashboardController {

    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboard() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = (String) authentication.getPrincipal();
        log.error("Dashboard accessed by: {}", email);

        if (email != null && email.toLowerCase().startsWith("outreachdepartment")) {
            log.error("Access GRANTED for: {}", email);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Welcome to the Dashboard");
            response.put("options",
                    new String[] { "Create Offer", "Update Offer", "See All Offers", "See Offer By ID", "Logout" });
            return ResponseEntity.ok(response);
        } else {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Access Denied");
            response.put("options", "Logout");
            return ResponseEntity.status(403).body(response);
        }
    }
}
