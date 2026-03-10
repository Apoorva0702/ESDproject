package com.EsdProject.controller;

import com.EsdProject.service.TokenService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.util.Map;

@Controller
@RequiredArgsConstructor
public class OAuthController {

    private final TokenService tokenService;

    @Value("${spring.security.oauth2.client.registration.google.client-id}")
    private String clientId;

    @Value("${spring.security.oauth2.client.registration.google.redirect-uri}")
    private String redirectUri;

    @GetMapping("/login")
    public void login(HttpServletResponse response) throws IOException {
        String authorizationUri = UriComponentsBuilder.fromUriString("https://accounts.google.com/o/oauth2/v2/auth")
                .queryParam("client_id", clientId)
                .queryParam("redirect_uri", redirectUri)
                .queryParam("response_type", "code")
                .queryParam("scope", "openid email profile")
                .build().toUriString();
        response.sendRedirect(authorizationUri);
    }

    @GetMapping("/oauth2/callback")
    public void callback(@RequestParam("code") String code, HttpSession session, HttpServletResponse response)
            throws IOException {
        Map<String, Object> tokens = tokenService.exchangeCode(code, redirectUri);

        if (tokens != null && tokens.containsKey("id_token")) {
            String idToken = (String) tokens.get("id_token");
            String accessToken = (String) tokens.get("access_token");
            String refreshToken = (String) tokens.get("refresh_token");

            // Store tokens
            session.setAttribute("access_token", accessToken);
            if (refreshToken != null) {
                session.setAttribute("refresh_token", refreshToken);
            }

            // Set ID token in HTTP-only cookie
            Cookie cookie = new Cookie("id_token", idToken);
            cookie.setHttpOnly(true);
            cookie.setSecure(false); // Set to true in production (HTTPS)
            cookie.setPath("/");
            cookie.setMaxAge(7 * 24 * 60 * 60); // 7 days
            response.addCookie(cookie);

            response.sendRedirect("http://localhost:5173/dashboard"); // Redirect to frontend dashboard
        } else {
            response.sendRedirect("http://localhost:5173/login?error=auth_failed");
        }
    }

    @GetMapping("/signout")
    public void signout(HttpSession session, HttpServletResponse response) throws IOException {
        session.invalidate();

        Cookie cookie = new Cookie("id_token", null);
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        cookie.setMaxAge(0); // Delete cookie
        response.addCookie(cookie);

        response.sendRedirect("http://localhost:5173/login");
    }
}
