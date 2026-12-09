package com.campusconnect.controller;

import com.campusconnect.config.JwtUtil;
import com.campusconnect.dto.AuthRequest;
import com.campusconnect.dto.RegisterRequest;
import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import com.campusconnect.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthControllerTest {

    @Mock UserRepository userRepository;
    @Mock PasswordEncoder passwordEncoder;
    @Mock AuthenticationManager authenticationManager;
    @Mock JwtUtil jwtUtil;

    @InjectMocks AuthController authController;

    @Test
    void registerCreatesUserAndReturnsToken() {
        RegisterRequest request = new RegisterRequest(
                "Test Student", "student@test.com", "password",
                Role.STUDENT, "IT");

        when(userRepository.existsByEmail("student@test.com")).thenReturn(false);
        when(passwordEncoder.encode("password")).thenReturn("encoded-password");
        when(jwtUtil.generateToken("student@test.com", "STUDENT"))
                .thenReturn("test-token");

        when(userRepository.save(any(User.class))).thenAnswer(invocation -> {
            User user = invocation.getArgument(0);
            user.setId(1L);
            return user;
        });

        ResponseEntity<?> response = authController.register(request);

        assertEquals(200, response.getStatusCode().value());
        assertNotNull(response.getBody());
        verify(userRepository).save(any(User.class));
        verify(jwtUtil).generateToken("student@test.com", "STUDENT");
    }

    @Test
    void registerRejectsAlreadyRegisteredEmail() {
        RegisterRequest request = new RegisterRequest(
                "Test Student", "student@test.com", "password",
                Role.STUDENT, "IT");

        when(userRepository.existsByEmail("student@test.com")).thenReturn(true);

        ResponseEntity<?> response = authController.register(request);

        assertEquals(400, response.getStatusCode().value());
        assertEquals("Email already registered", response.getBody());
        verify(userRepository, never()).save(any(User.class));
        verifyNoInteractions(passwordEncoder, jwtUtil);
    }

    @Test
    void loginAuthenticatesUserAndReturnsToken() {
        AuthRequest request = new AuthRequest("student@test.com", "password");

        User user = User.builder()
                .id(1L)
                .fullName("Test Student")
                .email("student@test.com")
                .password("encoded-password")
                .role(Role.STUDENT)
                .enabled(true)
                .build();

        when(userRepository.findByEmail("student@test.com"))
                .thenReturn(Optional.of(user));
        when(jwtUtil.generateToken("student@test.com", "STUDENT"))
                .thenReturn("test-token");

        ResponseEntity<?> response = authController.login(request);

        assertEquals(200, response.getStatusCode().value());
        assertNotNull(response.getBody());
        verify(authenticationManager).authenticate(
                any(UsernamePasswordAuthenticationToken.class));
        verify(jwtUtil).generateToken("student@test.com", "STUDENT");
    }

    @Test
    void loginThrowsWhenUserDoesNotExist() {
        AuthRequest request = new AuthRequest("missing@test.com", "password");

        when(userRepository.findByEmail("missing@test.com"))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> authController.login(request));
        verify(authenticationManager).authenticate(
                any(UsernamePasswordAuthenticationToken.class));
        verifyNoInteractions(jwtUtil);
    }
}
