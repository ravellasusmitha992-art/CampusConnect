package com.campusconnect.service;

import com.campusconnect.dto.NotificationResponse;
import com.campusconnect.entity.Announcement;
import com.campusconnect.entity.Notification;
import com.campusconnect.entity.User;
import com.campusconnect.repository.NotificationRepository;
import com.campusconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<NotificationResponse> getForUser(Long userId) {
        return notificationRepository
                .findByRecipientIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(NotificationResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public long getUnreadCount(Long userId) {
        return notificationRepository.countByRecipientIdAndReadFalse(userId);
    }

    @Transactional
    public NotificationResponse markRead(Long notificationId, Long userId) {
        Notification notification = notificationRepository
                .findByIdAndRecipientId(notificationId, userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Notification not found"));

        notification.setRead(true);
        return NotificationResponse.from(notification);
    }

    @Transactional
    public void markAllRead(Long userId) {
        List<Notification> notifications =
                notificationRepository.findByRecipientIdAndReadFalse(userId);

        notifications.forEach(notification -> notification.setRead(true));
        notificationRepository.saveAll(notifications);
    }

    @Transactional
    public void createAnnouncementNotifications(Announcement announcement, Long authorId) {
        List<Notification> notifications = userRepository.findByEnabledTrue()
                .stream()
                .filter(user -> !user.getId().equals(authorId))
                .map(user -> Notification.builder()
                        .recipient(user)
                        .title(announcement.getTitle())
                        .message("A new campus announcement has been posted.")
                        .type("ANNOUNCEMENT")
                        .referenceId(announcement.getId())
                        .read(false)
                        .build())
                .toList();

        notificationRepository.saveAll(notifications);
    }
}
