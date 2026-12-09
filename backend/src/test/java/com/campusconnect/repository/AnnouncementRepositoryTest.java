package com.campusconnect.repository;

import com.campusconnect.entity.Announcement;
import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class AnnouncementRepositoryTest {

    @Autowired
    private AnnouncementRepository announcementRepository;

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

    @Test
    void saveAnnouncementAssignsGeneratedIdAndCreatedAt() {
        User user = createUser("save-announcement@test.com");
        Announcement announcement = Announcement.builder()
                .title("Campus Update")
                .content("Important campus announcement")
                .postedBy(user)
                .build();

        Announcement saved = announcementRepository.saveAndFlush(announcement);

        assertNotNull(saved.getId());
        assertNotNull(saved.getCreatedAt());
        assertEquals("Campus Update", saved.getTitle());
        assertEquals(user.getId(), saved.getPostedBy().getId());
    }

    @Test
    void findByPostedByIdReturnsOnlyUsersAnnouncements() {
        User firstUser = createUser("first-announcement@test.com");
        User secondUser = createUser("second-announcement@test.com");

        announcementRepository.save(Announcement.builder()
                .title("First Announcement")
                .content("First content")
                .postedBy(firstUser)
                .build());

        announcementRepository.save(Announcement.builder()
                .title("Second Announcement")
                .content("Second content")
                .postedBy(secondUser)
                .build());

        List<Announcement> results =
                announcementRepository.findByPostedBy_Id(firstUser.getId());

        assertEquals(1, results.size());
        assertEquals("First Announcement", results.get(0).getTitle());
    }

    @Test
    void findByPostedByIdReturnsEmptyListWhenNoAnnouncementsExist() {
        User user = createUser("empty-announcement@test.com");

        assertTrue(announcementRepository.findByPostedBy_Id(user.getId()).isEmpty());
    }

    @Test
    void findByPostedByIdReturnsMultipleAnnouncementsForSameUser() {
        User user = createUser("multiple-announcements@test.com");

        announcementRepository.save(Announcement.builder()
                .title("First").content("First content").postedBy(user).build());

        announcementRepository.save(Announcement.builder()
                .title("Second").content("Second content").postedBy(user).build());

        List<Announcement> results =
                announcementRepository.findByPostedBy_Id(user.getId());

        assertEquals(2, results.size());
    }
}
