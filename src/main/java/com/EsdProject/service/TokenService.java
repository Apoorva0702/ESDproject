package com.EsdProject.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.BodyInserters;
import java.util.Map;
import org.springframework.core.ParameterizedTypeReference;

@Service
public class TokenService {

    @Value("${spring.security.oauth2.client.registration.google.client-id}")
    private String clientId;

    @Value("${spring.security.oauth2.client.registration.google.client-secret}")
    private String clientSecret;

    private final WebClient webClient;

    public TokenService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.build();
    }

    public Map<String, Object> exchangeCode(String code, String redirectUri) {
        return webClient.post()
                .uri("https://oauth2.googleapis.com/token")
                .body(BodyInserters.fromFormData("code", code)
                        .with("client_id", clientId)
                        .with("client_secret", clientSecret)
                        .with("redirect_uri", redirectUri)
                        .with("grant_type", "authorization_code"))
                .retrieve()
                .bodyToMono(new ParameterizedTypeReference<Map<String, Object>>() {
                })
                .block();
    }

    public Map<String, Object> validateIdToken(String idToken) {
        return webClient.get()
                .uri("https://oauth2.googleapis.com/tokeninfo?id_token=" + idToken)
                .retrieve()
                .bodyToMono(new ParameterizedTypeReference<Map<String, Object>>() {
                })
                .block();
    }

    public String getUserEmailFromIdToken(String idToken) {
        Map<String, Object> tokenInfo = validateIdToken(idToken);

        if (tokenInfo == null)
            return null;

        // Check Google error
        if (tokenInfo.containsKey("error_description"))
            return null;

        // Check expiry
        if (tokenInfo.containsKey("exp")) {
            long exp = Long.parseLong((String) tokenInfo.get("exp"));
            long now = System.currentTimeMillis() / 1000;

            if (exp < now) {
                return null; // token expired
            }
        } else {
            return null; // no exp means invalid
        }

        // Finally return email
        return (String) tokenInfo.get("email");
    }

    public boolean isTokenExpired(Map<String, Object> tokenInfo) {
        if (!tokenInfo.containsKey("exp"))
            return true;

        long exp = Long.parseLong((String) tokenInfo.get("exp"));
        long now = System.currentTimeMillis() / 1000;

        return exp < now;
    }

}
