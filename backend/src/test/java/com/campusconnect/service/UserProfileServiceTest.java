package com.campusconnect.service;

import com.campusconnect.dto.PasswordChangeRequest;
import com.campusconnect.dto.ProfileUpdateRequest;
import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import com.campusconnect.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserProfileServiceTest {

    @Mock UserRepository userRepository;
    @Mock PasswordEncoder passwordEncoder;

    @InjectMocks UserProfileService userProfileService;

    private User createUser() {
        return User.builder()
                .id(1L)
                .fullName("Test Student")
                .email("student@test.com")
                .password("encoded-old")
                .role(Role.STUDENT)
                .department("IT")
                .phone("1234567890")
                .bio("Student bio")
                .course("B.Tech")
                .studyYear("Third Year")
                .enabled(true)
                .build();
    }

    @Test
    void getProfileReturnsUserDetails() {
        when(userRepository.findByEmail("student@test.com"))
                .thenReturn(Optional.of(createUser()));

        var response = userProfileService.getProfile("student@test.com");

        assertEquals(1L, response.getId());
        assertEquals("Test Student", response.getFullName());
        assertEquals("student@test.com", response.getEmail());
        assertEquals(Role.STUDENT, response.getRole());
    }

    @Test
    void updateProfileTrimsFieldsAndSavesUser() {
        User user = createUser();
        ProfileUpdateRequest request = new ProfileUpdateRequest();
        request.setFullName("  Updated Student  ");
        request.setPhone(" 9876543210 ");
        request.setBio(" Updated bio ");
        request.setDepartment(" CSE ");
        request.setCourse(" B.Tech ");
        request.setStudyYear(" Final Year ");

        when(userRepository.findByEmail("student@test.com"))
                .thenReturn(Optional.of(user));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        var response = userProfileService.updateProfile("student@test.com", request);

        assertEquals("Updated Student", response.getFullName());
        assertEquals("9876543210", response.getPhone());
        assertEquals("Updated bio", response.getBio());
        assertEquals("CSE", response.getDepartment());
        assertEquals("B.Tech", response.getCourse());
        assertEquals("Final Year", response.getStudyYear());
        verify(userRepository).save(user);
    }

    @Test
    void updateProfileConvertsBlankOptionalFieldsToNull() {
        User user = createUser();
        ProfileUpdateRequest request = new ProfileUpdateRequest();
        request.setFullName("Updated Student");
        request.setPhone(" ");
        request.setBio(null);
        request.setDepartment("");
        request.setCourse(" ");
        request.setStudyYear(null);

        when(userRepository.findByEmail("student@test.com"))
                .thenReturn(Optional.of(user));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        var response = userProfileService.updateProfile("student@test.com", request);

        assertNull(response.getPhone());
        assertNull(response.getBio());
        assertNull(response.getDepartment());
        assertNull(response.getCourse());
        assertNull(response.getStudyYear());
    }

    @Test
    void getProfileThrowsNotFoundForUnknownUser() {
        when(userRepository.findByEmail("missing@test.com"))
                .thenReturn(Optional.empty());

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> userProfileService.getProfile("missing@test.com"));

        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
    }

    @Test
    void changePasswordUpdatesPasswordWhenCurrentPasswordMatches() {
        User user = createUser();
        PasswordChangeRequest request = new PasswordChangeRequest();
        request.setCurrentPassword("old-password");
        request.setNewPassword("new-password");

        when(userRepository.findByEmail("student@test.com"))
                .thenReturn(Optional.of(user));
        when(passwordEncoder.matches("old-password", "encoded-old")).thenReturn(true);
        when(passwordEncoder.matches("new-password", "encoded-old")).thenReturn(false);
        when(passwordEncoder.encode("new-password")).thenReturn("encoded-new");

        userProfileService.changePassword("student@test.com", request);

        assertEquals("encoded-new", user.getPassword());
        verify(userRepository).save(user);
    }

    @Test
    void changePasswordRejectsIncorrectCurrentPassword() {
        User user = createUser();
        PasswordChangeRequest request = new PasswordChangeRequest();
        request.setCurrentPassword("wrong-password");
        request.setNewPassword("new-password");

        when(userRepository.findByEmail("student@test.com"))
                .thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrong-password", "encoded-old")).thenReturn(false);

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> userProfileService.changePassword("student@test.com", request));

        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void changePasswordRejectsReusingCurrentPassword() {
        User user = createUser();
        PasswordChangeRequest request = new PasswordChangeRequest();
        request.setCurrentPassword("old-password");
        request.setNewPassword("old-password");

        when(userRepository.findByEmail("student@test.com"))
                .thenReturn(Optional.of(user));
        when(passwordEncoder.matches("old-password", "encoded-old")).thenReturn(true);

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> userProfileService.changePassword("student@test.com", request));

        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());
        verify(userRepository, never()).save(any(User.class));
    }
}
