package com.campusconnect.service;

import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import com.campusconnect.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CustomUserDetailsServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private CustomUserDetailsService customUserDetailsService;

    @Test
    void returnsUserDetailsWhenEmailExists() {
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

        CustomUserDetails result = (CustomUserDetails)
                customUserDetailsService.loadUserByUsername("student@test.com");

        assertEquals("student@test.com", result.getUsername());
        assertEquals("encoded-password", result.getPassword());
        assertSame(user, result.getUser());
        verify(userRepository).findByEmail("student@test.com");
    }

    @Test
    void throwsExceptionWhenEmailDoesNotExist() {
        when(userRepository.findByEmail("missing@test.com"))
                .thenReturn(Optional.empty());

        UsernameNotFoundException exception = assertThrows(
                UsernameNotFoundException.class,
                () -> customUserDetailsService.loadUserByUsername("missing@test.com")
        );

        assertEquals("User not found: missing@test.com", exception.getMessage());
        verify(userRepository).findByEmail("missing@test.com");
    }
}
