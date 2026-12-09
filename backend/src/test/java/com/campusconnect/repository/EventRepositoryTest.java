package com.campusconnect.repository;

import com.campusconnect.entity.Event;
import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class EventRepositoryTest {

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
        return Event.builder()
                .title(title)
                .description("Test event description")
                .venue("VVIT Campus")
                .createdBy(creator)
                .build();
    }

    @Test
    void saveEventAssignsGeneratedIdAndCreatedAt() {
        User creator = createUser("event-save@test.com", Role.FACULTY);

        Event saved = eventRepository.saveAndFlush(
                createEvent(creator, "Java Workshop"));

        assertNotNull(saved.getId());
        assertNotNull(saved.getCreatedAt());
        assertEquals("Java Workshop", saved.getTitle());
        assertEquals(creator.getId(), saved.getCreatedBy().getId());
    }

    @Test
    void findByCreatedByIdReturnsOnlyCreatorsEvents() {
        User firstCreator = createUser("event-first@test.com", Role.FACULTY);
        User secondCreator = createUser("event-second@test.com", Role.FACULTY);

        eventRepository.save(createEvent(firstCreator, "Java Workshop"));
        eventRepository.save(createEvent(secondCreator, "Python Workshop"));

        List<Event> results =
                eventRepository.findByCreatedBy_Id(firstCreator.getId());

        assertEquals(1, results.size());
        assertEquals("Java Workshop", results.get(0).getTitle());
    }

    @Test
    void findByCreatedByIdReturnsEmptyListWhenNoEventsExist() {
        User creator = createUser("event-empty@test.com", Role.FACULTY);

        assertTrue(eventRepository.findByCreatedBy_Id(creator.getId()).isEmpty());
    }

    @Test
    void findByCreatedByIdReturnsMultipleEventsForSameCreator() {
        User creator = createUser("event-multiple@test.com", Role.FACULTY);

        eventRepository.save(createEvent(creator, "Java Workshop"));
        eventRepository.save(createEvent(creator, "Spring Boot Session"));

        List<Event> results =
                eventRepository.findByCreatedBy_Id(creator.getId());

        assertEquals(2, results.size());
    }

    @Test
    void findByParticipantsIdReturnsOnlyParticipatingUsersEvents() {
        User creator = createUser("event-owner@test.com", Role.FACULTY);
        User firstStudent = createUser("event-student1@test.com", Role.STUDENT);
        User secondStudent = createUser("event-student2@test.com", Role.STUDENT);

        Event firstEvent = createEvent(creator, "Java Workshop");
        firstEvent.getParticipants().add(firstStudent);
        eventRepository.save(firstEvent);

        Event secondEvent = createEvent(creator, "Python Workshop");
        secondEvent.getParticipants().add(secondStudent);
        eventRepository.save(secondEvent);

        List<Event> results =
                eventRepository.findByParticipants_Id(firstStudent.getId());

        assertEquals(1, results.size());
        assertEquals("Java Workshop", results.get(0).getTitle());
    }

    @Test
    void findByParticipantsIdReturnsMultipleEventsForSameParticipant() {
        User creator = createUser("event-owner2@test.com", Role.FACULTY);
        User student = createUser("event-student3@test.com", Role.STUDENT);

        Event firstEvent = createEvent(creator, "Java Workshop");
        firstEvent.getParticipants().add(student);
        eventRepository.save(firstEvent);

        Event secondEvent = createEvent(creator, "Spring Boot Session");
        secondEvent.getParticipants().add(student);
        eventRepository.save(secondEvent);

        List<Event> results =
                eventRepository.findByParticipants_Id(student.getId());

        assertEquals(2, results.size());
    }
}
