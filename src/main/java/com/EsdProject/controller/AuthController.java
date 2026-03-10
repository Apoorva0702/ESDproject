package com.EsdProject.controller;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
public class AuthController {

    @GetMapping("/auth/me")
    public Map<String, Object> me() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || authentication.getPrincipal() == null) {
            return Map.of(
                    "authenticated", false,
                    "email", null,
                    "isOutreach", false);
        }

        String email = authentication.getPrincipal().toString();
        boolean isOutreach = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_OUTREACH"));

        return Map.of(
                "authenticated", true,
                "email", email,
                "isOutreach", isOutreach);
    }
}
