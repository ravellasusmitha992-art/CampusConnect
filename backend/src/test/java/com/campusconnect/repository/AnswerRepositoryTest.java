package com.campusconnect.repository;

import com.campusconnect.entity.Answer;
import com.campusconnect.entity.Question;
import com.campusconnect.entity.Role;
import com.campusconnect.entity.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class AnswerRepositoryTest {

    @Autowired
    private AnswerRepository answerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private QuestionRepository questionRepository;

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

    private Question createQuestion(User user) {
        return questionRepository.save(Question.builder()
                .title("Java Basics")
                .content("Explain OOP concepts")
                .askedBy(user)
                .build());
    }

    private Answer createAnswer(User user, Question question, String content) {
        return Answer.builder()
                .content(content)
                .answeredBy(user)
                .question(question)
                .build();
    }

    @Test
    void saveAnswerAssignsGeneratedIdAndCreatedAt() {
        User user = createUser("answer-save@test.com");
        Question question = createQuestion(user);

        Answer saved = answerRepository.saveAndFlush(
                createAnswer(user, question, "Encapsulation is an OOP concept"));

        assertNotNull(saved.getId());
        assertNotNull(saved.getCreatedAt());
        assertEquals(user.getId(), saved.getAnsweredBy().getId());
        assertEquals(question.getId(), saved.getQuestion().getId());
    }

    @Test
    void findByAnsweredByIdReturnsOnlyUsersAnswers() {
        User firstUser = createUser("answer-first@test.com");
        User secondUser = createUser("answer-second@test.com");
        Question question = createQuestion(firstUser);

        answerRepository.save(createAnswer(firstUser, question, "First answer"));
        answerRepository.save(createAnswer(secondUser, question, "Second answer"));

        List<Answer> results =
                answerRepository.findByAnsweredBy_Id(firstUser.getId());

        assertEquals(1, results.size());
        assertEquals("First answer", results.get(0).getContent());
    }

    @Test
    void findByAnsweredByIdReturnsEmptyListWhenNoAnswersExist() {
        User user = createUser("answer-empty@test.com");

        assertTrue(answerRepository.findByAnsweredBy_Id(user.getId()).isEmpty());
    }

    @Test
    void findByAnsweredByIdReturnsMultipleAnswersForSameUser() {
        User user = createUser("answer-multiple@test.com");
        Question question = createQuestion(user);

        answerRepository.save(createAnswer(user, question, "First answer"));
        answerRepository.save(createAnswer(user, question, "Second answer"));

        List<Answer> results =
                answerRepository.findByAnsweredBy_Id(user.getId());

        assertEquals(2, results.size());
    }

    @Test
    void findAllReturnsAllSavedAnswers() {
        User user = createUser("answer-all@test.com");
        Question question = createQuestion(user);

        answerRepository.save(createAnswer(user, question, "First answer"));
        answerRepository.save(createAnswer(user, question, "Second answer"));

        assertEquals(2, answerRepository.findAll().size());
    }
}
