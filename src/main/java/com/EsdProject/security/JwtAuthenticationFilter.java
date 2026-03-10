package com.EsdProject.security;

import com.EsdProject.service.TokenService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.ArrayList;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import lombok.extern.slf4j.Slf4j;

@Component
@RequiredArgsConstructor
@Slf4j
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final TokenService tokenService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        log.error("Incoming request: {} {}", request.getMethod(), request.getRequestURI());
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                log.error("Cookie: {} = {}", cookie.getName(), cookie.getValue());
            }
        } else {
            log.error("No cookies received");
        }

        String idToken = null;
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if ("id_token".equals(cookie.getName())) {
                    idToken = cookie.getValue();
                    break;
                }
            }
        }

        if (idToken != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            // log.info("Processing ID Token: {}", idToken.substring(0,
            // Math.min(idToken.length(), 20)) + "...");
            String email = tokenService.getUserEmailFromIdToken(idToken);
            // log.info("Extracted email from token: {}", email);
            if (email != null) {
                List<SimpleGrantedAuthority> authorities = new ArrayList<>();
                if (email.toLowerCase().startsWith("outreachdepartment")) {
                    authorities.add(new SimpleGrantedAuthority("ROLE_OUTREACH"));
                }

                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                        email, null, authorities);
                authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authentication);
            }
        }

        filterChain.doFilter(request, response);
    }
}
