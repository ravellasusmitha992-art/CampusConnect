package com.campusconnect.service;

import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class CustomUserDetailsTest {

    private User createUser() {
        return User.builder()
                .id(1L)
                .fullName("Test Student")
                .email("student@test.com")
                .password("encoded-password")
                .role(Role.STUDENT)
                .enabled(true)
                .build();
    }

    @Test
    void returnsCorrectUsernameAndPassword() {
        User user = createUser();
        CustomUserDetails details = new CustomUserDetails(user);

        assertEquals("student@test.com", details.getUsername());
        assertEquals("encoded-password", details.getPassword());
        assertSame(user, details.getUser());
    }

    @Test
    void returnsRoleAsGrantedAuthority() {
        CustomUserDetails details = new CustomUserDetails(createUser());

        assertEquals("ROLE_STUDENT",
                details.getAuthorities().iterator().next().getAuthority());
    }

    @Test
    void returnsAccountStatusFlags() {
        CustomUserDetails details = new CustomUserDetails(createUser());

        assertTrue(details.isAccountNonExpired());
        assertTrue(details.isAccountNonLocked());
        assertTrue(details.isCredentialsNonExpired());
        assertTrue(details.isEnabled());
    }

    @Test
    void reportsDisabledUserAsNotEnabled() {
        User user = createUser();
        user.setEnabled(false);

        assertFalse(new CustomUserDetails(user).isEnabled());
    }
}
