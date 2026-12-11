package com.campusconnect.config;

import com.campusconnect.service.CustomUserDetailsService;
import io.jsonwebtoken.MalformedJwtException;
import jakarta.servlet.FilterChain;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class JwtAuthFilterTest {

    @Mock
    private JwtUtil jwtUtil;

    @Mock
    private CustomUserDetailsService userDetailsService;

    @Mock
    private UserDetails userDetails;

    @Mock
    private FilterChain filterChain;

    @AfterEach
    void clearSecurityContext() {
        SecurityContextHolder.clearContext();
    }

    private MockHttpServletRequest request(String authorization) {
        MockHttpServletRequest request =
                new MockHttpServletRequest("GET", "/api/questions");
        if (authorization != null) {
            request.addHeader("Authorization", authorization);
        }
        return request;
    }

    @Test
    void continuesWhenAuthorizationHeaderIsMissing() throws Exception {
        JwtAuthFilter filter = new JwtAuthFilter(jwtUtil, userDetailsService);

        filter.doFilterInternal(
                request(null), new MockHttpServletResponse(), filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verifyNoInteractions(jwtUtil, userDetailsService);
        verify(filterChain).doFilter(any(), any());
    }

    @Test
    void authenticatesUserWhenTokenIsValid() throws Exception {
        JwtAuthFilter filter = new JwtAuthFilter(jwtUtil, userDetailsService);
        when(jwtUtil.extractEmail("valid-token")).thenReturn("student@test.com");
        when(userDetailsService.loadUserByUsername("student@test.com"))
                .thenReturn(userDetails);
        when(userDetails.getUsername()).thenReturn("student@test.com");
        when(userDetails.getAuthorities()).thenReturn(java.util.Collections.emptyList());
        when(jwtUtil.isTokenValid("valid-token", "student@test.com")).thenReturn(true);

        filter.doFilterInternal(
                request("Bearer valid-token"),
                new MockHttpServletResponse(), filterChain);

        assertNotNull(SecurityContextHolder.getContext().getAuthentication());
        assertSame(userDetails,
                SecurityContextHolder.getContext().getAuthentication().getPrincipal());
        verify(filterChain).doFilter(any(), any());
    }

    @Test
    void continuesWithoutAuthenticationWhenTokenIsInvalid() throws Exception {
        JwtAuthFilter filter = new JwtAuthFilter(jwtUtil, userDetailsService);
        when(jwtUtil.extractEmail("invalid-token")).thenReturn("student@test.com");
        when(userDetailsService.loadUserByUsername("student@test.com"))
                .thenReturn(userDetails);
        when(userDetails.getUsername()).thenReturn("student@test.com");
        when(jwtUtil.isTokenValid("invalid-token", "student@test.com")).thenReturn(false);

        filter.doFilterInternal(
                request("Bearer invalid-token"),
                new MockHttpServletResponse(), filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verify(filterChain).doFilter(any(), any());
    }

    @Test
    void continuesWhenTokenParsingThrowsJwtException() throws Exception {
        JwtAuthFilter filter = new JwtAuthFilter(jwtUtil, userDetailsService);
        when(jwtUtil.extractEmail("malformed-token"))
                .thenThrow(new MalformedJwtException("Malformed token"));

        filter.doFilterInternal(
                request("Bearer malformed-token"),
                new MockHttpServletResponse(), filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verify(filterChain).doFilter(any(), any());
    }

    @Test
    void continuesWhenTokenReferencesUnknownUser() throws Exception {
        JwtAuthFilter filter = new JwtAuthFilter(jwtUtil, userDetailsService);
        when(jwtUtil.extractEmail("unknown-user-token")).thenReturn("missing@test.com");
        when(userDetailsService.loadUserByUsername("missing@test.com"))
                .thenThrow(new UsernameNotFoundException("User not found"));

        filter.doFilterInternal(
                request("Bearer unknown-user-token"),
                new MockHttpServletResponse(), filterChain);

        assertNull(SecurityContextHolder.getContext().getAuthentication());
        verify(filterChain).doFilter(any(), any());
    }

    @Test
    void skipsJwtFilterForPublicAuthenticationEndpoints() {
        JwtAuthFilter filter = new JwtAuthFilter(jwtUtil, userDetailsService);

        MockHttpServletRequest register =
                new MockHttpServletRequest("POST", "/api/auth/register");
        register.setServletPath("/api/auth/register");
        MockHttpServletRequest login =
                new MockHttpServletRequest("POST", "/api/auth/login");
        login.setServletPath("/api/auth/login");

        assertTrue(filter.shouldNotFilter(register));
        assertTrue(filter.shouldNotFilter(login));
    }
}


