package com.campusconnect.repository;

import com.campusconnect.entity.Notification;
import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class NotificationRepositoryTest {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private UserRepository userRepository;

    private User createUser(String email) {
        return userRepository.save(User.builder()
                .fullName("Test Student")
                .email(email)
                .password("encoded-password")
                .role(Role.STUDENT)
                .department("IT")
                .enabled(true)
                .build());
    }

    private Notification createNotification(
            User recipient, String title, boolean read, LocalDateTime createdAt) {
        return Notification.builder()
                .recipient(recipient)
                .title(title)
                .message("Test notification message")
                .type("GENERAL")
                .read(read)
                .createdAt(createdAt)
                .build();
    }

    @Test
    void saveNotificationAssignsGeneratedIdAndCreatedAt() {
        User user = createUser("notification-save@test.com");

        Notification saved = notificationRepository.saveAndFlush(
                Notification.builder()
                        .recipient(user)
                        .title("Welcome")
                        .message("Welcome to CampusConnect")
                        .type("GENERAL")
                        .build());

        assertNotNull(saved.getId());
        assertNotNull(saved.getCreatedAt());
        assertEquals(user.getId(), saved.getRecipient().getId());
    }

    @Test
    void findByRecipientIdOrderByCreatedAtDescReturnsLatestFirst() {
        User user = createUser("notification-order@test.com");

        notificationRepository.save(createNotification(
                user, "Older", false, LocalDateTime.now().minusDays(2)));
        notificationRepository.save(createNotification(
                user, "Newer", false, LocalDateTime.now().minusDays(1)));

        List<Notification> results =
                notificationRepository.findByRecipientIdOrderByCreatedAtDesc(user.getId());

        assertEquals(2, results.size());
        assertEquals("Newer", results.get(0).getTitle());
        assertEquals("Older", results.get(1).getTitle());
    }

    @Test
    void countByRecipientIdAndReadFalseCountsOnlyUnreadNotifications() {
        User user = createUser("notification-count@test.com");
        User anotherUser = createUser("notification-other@test.com");

        notificationRepository.save(createNotification(
                user, "Unread one", false, LocalDateTime.now()));
        notificationRepository.save(createNotification(
                user, "Unread two", false, LocalDateTime.now().plusSeconds(1)));
        notificationRepository.save(createNotification(
                user, "Read notification", true, LocalDateTime.now().plusSeconds(2)));
        notificationRepository.save(createNotification(
                anotherUser, "Other user notification", false, LocalDateTime.now()));

        assertEquals(2,
                notificationRepository.countByRecipientIdAndReadFalse(user.getId()));
    }

    @Test
    void findByIdAndRecipientIdReturnsMatchingNotification() {
        User user = createUser("notification-find@test.com");

        Notification saved = notificationRepository.saveAndFlush(
                createNotification(user, "Assignment", false, LocalDateTime.now()));

        Optional<Notification> result =
                notificationRepository.findByIdAndRecipientId(saved.getId(), user.getId());

        assertTrue(result.isPresent());
        assertEquals("Assignment", result.get().getTitle());
    }

    @Test
    void findByIdAndRecipientIdReturnsEmptyForDifferentRecipient() {
        User owner = createUser("notification-owner@test.com");
        User anotherUser = createUser("notification-wrong@test.com");

        Notification saved = notificationRepository.saveAndFlush(
                createNotification(owner, "Private notification", false, LocalDateTime.now()));

        assertTrue(notificationRepository
                .findByIdAndRecipientId(saved.getId(), anotherUser.getId())
                .isEmpty());
    }

    @Test
    void findByRecipientIdAndReadFalseReturnsOnlyUnreadNotifications() {
        User user = createUser("notification-unread@test.com");

        notificationRepository.save(createNotification(
                user, "Unread", false, LocalDateTime.now()));
        notificationRepository.save(createNotification(
                user, "Read", true, LocalDateTime.now().plusSeconds(1)));

        List<Notification> results =
                notificationRepository.findByRecipientIdAndReadFalse(user.getId());

        assertEquals(1, results.size());
        assertEquals("Unread", results.get(0).getTitle());
    }
}
