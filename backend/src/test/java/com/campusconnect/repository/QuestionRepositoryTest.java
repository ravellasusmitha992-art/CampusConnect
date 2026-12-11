package com.campusconnect.repository;

import com.campusconnect.entity.Question;
import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class QuestionRepositoryTest {

    @Autowired
    private QuestionRepository questionRepository;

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
    void saveQuestionAssignsGeneratedId() {
        User user = createUser("save@test.com");
        Question question = Question.builder()
                .title("Java Basics")
                .content("Explain OOP concepts")
                .askedBy(user)
                .build();

        Question saved = questionRepository.save(question);

        assertNotNull(saved.getId());
        assertEquals("Java Basics", saved.getTitle());
        assertEquals(user.getId(), saved.getAskedBy().getId());
    }

    @Test
    void findByAskedByIdReturnsOnlyUsersQuestions() {
        User firstUser = createUser("first@test.com");
        User secondUser = createUser("second@test.com");

        questionRepository.save(Question.builder()
                .title("First Question").content("First content")
                .askedBy(firstUser).build());

        questionRepository.save(Question.builder()
                .title("Second Question").content("Second content")
                .askedBy(secondUser).build());

        List<Question> results =
                questionRepository.findByAskedBy_Id(firstUser.getId());

        assertEquals(1, results.size());
        assertEquals("First Question", results.get(0).getTitle());
    }

    @Test
    void findByAskedByIdReturnsEmptyListWhenNoQuestionsExist() {
        User user = createUser("empty@test.com");

        assertTrue(questionRepository.findByAskedBy_Id(user.getId()).isEmpty());
    }

    @Test
    void findAllByOrderByCreatedAtDescReturnsNewestFirst() throws InterruptedException {
        User user = createUser("order@test.com");

        Question older = questionRepository.save(Question.builder()
                .title("Older Question").content("Older content")
                .askedBy(user).build());

        Thread.sleep(20);

        Question newer = questionRepository.save(Question.builder()
                .title("Newer Question").content("Newer content")
                .askedBy(user).build());

        List<Question> results =
                questionRepository.findAllByOrderByCreatedAtDesc();

        assertEquals(2, results.size());
        assertEquals(newer.getId(), results.get(0).getId());
        assertEquals(older.getId(), results.get(1).getId());
    }

    @Test
    void findAllByOrderByCreatedAtDescReturnsEmptyListWhenNoQuestionsExist() {
        assertTrue(questionRepository.findAllByOrderByCreatedAtDesc().isEmpty());
    }
}
