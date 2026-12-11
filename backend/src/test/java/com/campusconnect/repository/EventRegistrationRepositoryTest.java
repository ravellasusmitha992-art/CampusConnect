package com.campusconnect.repository;

import com.campusconnect.entity.Event;
import com.campusconnect.entity.EventRegistration;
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
class EventRegistrationRepositoryTest {

    @Autowired
    private EventRegistrationRepository registrationRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;

    private User createUser(String email, Role role) {
        return userRepository.save(User.builder()
                .fullName("Test User")
                .email(email)
                .password("encoded-password")
                .role(role)
                .department("IT")
                .enabled(true)
                .build());
    }

    private Event createEvent(User creator, String title) {
        return eventRepository.saveAndFlush(Event.builder()
                .title(title)
                .description("Test event")
                .venue("VVIT Campus")
                .createdBy(creator)
                .build());
    }

    private EventRegistration createRegistration(
            Event event, User user, LocalDateTime registeredAt) {
        return EventRegistration.builder()
                .event(event)
                .user(user)
                .phone("9876543210")
                .teamName("Team Alpha")
                .notes("Test registration")
                .registeredAt(registeredAt)
                .build();
    }

    @Test
    void saveRegistrationAssignsGeneratedIdAndRegisteredAt() {
        User creator = createUser("registration-creator@test.com", Role.FACULTY);
        User student = createUser("registration-student@test.com", Role.STUDENT);
        Event event = createEvent(creator, "Java Workshop");

        EventRegistration saved = registrationRepository.saveAndFlush(
                EventRegistration.builder()
                        .event(event)
                        .user(student)
                        .phone("9876543210")
                        .teamName("Team Alpha")
                        .build());

        assertNotNull(saved.getId());
        assertNotNull(saved.getRegisteredAt());
        assertEquals(event.getId(), saved.getEvent().getId());
        assertEquals(student.getId(), saved.getUser().getId());
    }

    @Test
    void existsByEventIdAndUserIdReturnsTrueForExistingRegistration() {
        User creator = createUser("registration-exists-creator@test.com", Role.FACULTY);
        User student = createUser("registration-exists-student@test.com", Role.STUDENT);
        Event event = createEvent(creator, "Java Workshop");

        registrationRepository.saveAndFlush(
                createRegistration(event, student, LocalDateTime.now()));

        assertTrue(registrationRepository
                .existsByEvent_IdAndUser_Id(event.getId(), student.getId()));
    }

    @Test
    void existsByEventIdAndUserIdReturnsFalseWhenRegistrationDoesNotExist() {
        User creator = createUser("registration-missing-creator@test.com", Role.FACULTY);
        User student = createUser("registration-missing-student@test.com", Role.STUDENT);
        Event event = createEvent(creator, "Java Workshop");

        assertFalse(registrationRepository
                .existsByEvent_IdAndUser_Id(event.getId(), student.getId()));
    }

    @Test
    void countByEventIdReturnsNumberOfRegistrations() {
        User creator = createUser("registration-count-creator@test.com", Role.FACULTY);
        User firstStudent = createUser("registration-count1@test.com", Role.STUDENT);
        User secondStudent = createUser("registration-count2@test.com", Role.STUDENT);
        Event event = createEvent(creator, "Java Workshop");

        registrationRepository.save(createRegistration(
                event, firstStudent, LocalDateTime.now()));
        registrationRepository.save(createRegistration(
                event, secondStudent, LocalDateTime.now().plusSeconds(1)));

        assertEquals(2, registrationRepository.countByEvent_Id(event.getId()));
    }

    @Test
    void findByEventIdAndUserIdReturnsMatchingRegistration() {
        User creator = createUser("registration-find-creator@test.com", Role.FACULTY);
        User student = createUser("registration-find-student@test.com", Role.STUDENT);
        Event event = createEvent(creator, "Java Workshop");

        EventRegistration saved = registrationRepository.saveAndFlush(
                createRegistration(event, student, LocalDateTime.now()));

        Optional<EventRegistration> result =
                registrationRepository.findByEvent_IdAndUser_Id(
                        event.getId(), student.getId());

        assertTrue(result.isPresent());
        assertEquals(saved.getId(), result.get().getId());
    }

    @Test
    void findAllByEventIdOrderByRegisteredAtAscReturnsOldestFirst() {
        User creator = createUser("registration-order-creator@test.com", Role.FACULTY);
        User firstStudent = createUser("registration-order1@test.com", Role.STUDENT);
        User secondStudent = createUser("registration-order2@test.com", Role.STUDENT);
        Event event = createEvent(creator, "Java Workshop");

        registrationRepository.save(createRegistration(
                event, secondStudent, LocalDateTime.of(2026, 1, 2, 10, 0)));
        registrationRepository.save(createRegistration(
                event, firstStudent, LocalDateTime.of(2026, 1, 1, 10, 0)));

        List<EventRegistration> results =
                registrationRepository.findAllByEvent_IdOrderByRegisteredAtAsc(event.getId());

        assertEquals(2, results.size());
        assertEquals(firstStudent.getId(), results.get(0).getUser().getId());
        assertEquals(secondStudent.getId(), results.get(1).getUser().getId());
    }
}
