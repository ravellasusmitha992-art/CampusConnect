package com.campusconnect.service;

import com.campusconnect.dto.NotificationResponse;
import com.campusconnect.entity.Announcement;
import com.campusconnect.entity.Notification;
import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import com.campusconnect.repository.NotificationRepository;
import com.campusconnect.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NotificationServiceTest {

    @Mock
    private NotificationRepository notificationRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private NotificationService notificationService;

    private Notification createNotification(Long id, User recipient, boolean read) {
        return Notification.builder()
                .id(id)
                .recipient(recipient)
                .title("Test announcement")
                .message("Campus event announced")
                .type("ANNOUNCEMENT")
                .referenceId(10L)
                .read(read)
                .createdAt(LocalDateTime.now())
                .build();
    }

    private User createUser(Long id, String email) {
        return User.builder()
                .id(id)
                .fullName("Test User")
                .email(email)
                .password("encoded-password")
                .role(Role.STUDENT)
                .enabled(true)
                .build();
    }

    @Test
    void getForUserReturnsNotificationResponses() {
        User user = createUser(1L, "student@test.com");
        Notification notification = createNotification(10L, user, false);

        when(notificationRepository.findByRecipientIdOrderByCreatedAtDesc(1L))
                .thenReturn(List.of(notification));

        List<NotificationResponse> result = notificationService.getForUser(1L);

        assertEquals(1, result.size());
        assertEquals(10L, result.get(0).id());
        assertEquals("Test announcement", result.get(0).title());
        assertFalse(result.get(0).read());
        verify(notificationRepository).findByRecipientIdOrderByCreatedAtDesc(1L);
    }

    @Test
    void getUnreadCountReturnsRepositoryCount() {
        when(notificationRepository.countByRecipientIdAndReadFalse(1L))
                .thenReturn(3L);

        long result = notificationService.getUnreadCount(1L);

        assertEquals(3L, result);
        verify(notificationRepository).countByRecipientIdAndReadFalse(1L);
    }

    @Test
    void markReadUpdatesNotificationForItsRecipient() {
        User user = createUser(1L, "student@test.com");
        Notification notification = createNotification(10L, user, false);

        when(notificationRepository.findByIdAndRecipientId(10L, 1L))
                .thenReturn(Optional.of(notification));

        NotificationResponse result = notificationService.markRead(10L, 1L);

        assertTrue(notification.isRead());
        assertTrue(result.read());
        assertEquals(10L, result.id());
    }

    @Test
    void markReadThrowsNotFoundWhenNotificationDoesNotBelongToUser() {
        when(notificationRepository.findByIdAndRecipientId(10L, 2L))
                .thenReturn(Optional.empty());

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> notificationService.markRead(10L, 2L)
        );

        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
    }

    @Test
    void markAllReadUpdatesAndSavesUnreadNotifications() {
        User user = createUser(1L, "student@test.com");
        Notification first = createNotification(10L, user, false);
        Notification second = createNotification(11L, user, false);

        when(notificationRepository.findByRecipientIdAndReadFalse(1L))
                .thenReturn(List.of(first, second));

        notificationService.markAllRead(1L);

        assertTrue(first.isRead());
        assertTrue(second.isRead());
        verify(notificationRepository).saveAll(List.of(first, second));
    }

    @Test
    void createAnnouncementNotificationsExcludesAuthor() {
        User author = createUser(1L, "faculty@test.com");
        User recipient = createUser(2L, "student@test.com");

        Announcement announcement = new Announcement();
        announcement.setId(50L);
        announcement.setTitle("Exam Schedule");

        when(userRepository.findByEnabledTrue())
                .thenReturn(List.of(author, recipient));

        notificationService.createAnnouncementNotifications(announcement, 1L);

        ArgumentCaptor<Iterable<Notification>> captor =
                ArgumentCaptor.forClass(Iterable.class);

        verify(notificationRepository).saveAll(captor.capture());

        List<Notification> saved = new java.util.ArrayList<>();
        captor.getValue().forEach(saved::add);

        assertEquals(1, saved.size());
        assertEquals(recipient.getId(), saved.get(0).getRecipient().getId());
        assertEquals("Exam Schedule", saved.get(0).getTitle());
        assertEquals("ANNOUNCEMENT", saved.get(0).getType());
        assertEquals(50L, saved.get(0).getReferenceId());
        assertFalse(saved.get(0).isRead());
    }
}
