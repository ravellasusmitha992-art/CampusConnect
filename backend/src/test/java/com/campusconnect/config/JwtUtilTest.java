package com.campusconnect.config;

import io.jsonwebtoken.JwtException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;

class JwtUtilTest {

    private JwtUtil jwtUtil;

    @BeforeEach
    void setUp() {
        jwtUtil = new JwtUtil();
        ReflectionTestUtils.setField(
                jwtUtil, "secret",
                "campusconnect-test-secret-key-32-characters-minimum"
        );
        ReflectionTestUtils.setField(jwtUtil, "expirationMs", 3600000L);
    }

    @Test
    void generatesTokenSuccessfully() {
        String token = jwtUtil.generateToken("student@test.com", "STUDENT");

        assertNotNull(token);
        assertFalse(token.isBlank());
    }

    @Test
    void extractsEmailFromToken() {
        String token = jwtUtil.generateToken("student@test.com", "STUDENT");

        assertEquals("student@test.com", jwtUtil.extractEmail(token));
    }

    @Test
    void extractsRoleFromToken() {
        String token = jwtUtil.generateToken("student@test.com", "STUDENT");

        assertEquals("STUDENT", jwtUtil.extractRole(token));
    }

    @Test
    void validatesTokenForMatchingEmail() {
        String token = jwtUtil.generateToken("student@test.com", "STUDENT");

        assertTrue(jwtUtil.isTokenValid(token, "student@test.com"));
    }

    @Test
    void rejectsTokenForDifferentEmail() {
        String token = jwtUtil.generateToken("student@test.com", "STUDENT");

        assertFalse(jwtUtil.isTokenValid(token, "admin@test.com"));
    }

    @Test
    void rejectsMalformedToken() {
        assertThrows(JwtException.class,
                () -> jwtUtil.extractEmail("invalid-token"));
    }
}
