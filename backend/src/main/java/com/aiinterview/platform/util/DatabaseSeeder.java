package com.aiinterview.platform.util;

import com.aiinterview.platform.entity.*;
import com.aiinterview.platform.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private InterviewRepository interviewRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private AnswerRepository answerRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        String testEmail = "candidate@placement.com";
        if (userRepository.existsByEmail(testEmail)) {
            return;
        }

        System.out.println(">>> SEEDING DEVELOPMENT DATABASE WITH MOCK PLACEMENT HISTORY...");

        // 1. Seed candidate user
        User user = User.builder()
                .email(testEmail)
                .password(passwordEncoder.encode("secretpassword"))
                .firstName("Candidate")
                .lastName("One")
                .role(Role.ROLE_USER)
                .build();
        user = userRepository.save(user);

        // Seed admin user
        String adminEmail = "admin@placement.com";
        if (!userRepository.existsByEmail(adminEmail)) {
            User admin = User.builder()
                    .email(adminEmail)
                    .password(passwordEncoder.encode("adminpassword"))
                    .firstName("Placement")
                    .lastName("Officer")
                    .role(Role.ROLE_ADMIN)
                    .build();
            userRepository.save(admin);
        }

        // 2. Seed Interview 1 (Full Stack Engineer - Medium)
        Interview int1 = Interview.builder()
                .user(user)
                .jobRole("Full Stack Engineer")
                .difficulty("MEDIUM")
                .experienceLevel("JUNIOR")
                .totalScore(78)
                .durationMinutes(45)
                .startedAt(LocalDateTime.now().minusDays(3).minusHours(2))
                .completedAt(LocalDateTime.now().minusDays(3).minusHours(1))
                .build();
        int1 = interviewRepository.save(int1);

        // Seed questions & answers for Int 1
        Question q1_1 = Question.builder()
                .interview(int1)
                .category("HR")
                .questionText("Tell me about yourself and why you chose software engineering.")
                .modelAnswer("A strong candidate mentions their background, CS placements projects, and passion for problem-solving.")
                .weight(10)
                .orderIndex(0)
                .build();
        q1_1 = questionRepository.save(q1_1);

        Answer a1_1 = Answer.builder()
                .question(q1_1)
                .userAnswerText("I am a final-year Computer Science student. I love building full stack projects. I chose software engineering because I enjoy bringing products to life and automating things.")
                .score(8)
                .confidenceScore(85)
                .aiExplanation("Good overview of technical interests. Could structure it slightly better focusing on team impact.")
                .aiSuggestion("Mention specific frameworks you used in your placements projects.")
                .build();
        answerRepository.save(a1_1);

        Question q1_2 = Question.builder()
                .interview(int1)
                .category("TECHNICAL")
                .questionText("Explain the difference between SQL and NoSQL databases.")
                .modelAnswer("SQL is relational, schema-based, vertically scalable, uses JOINs. NoSQL is non-relational, flexible schema, horizontally scalable.")
                .weight(10)
                .orderIndex(1)
                .build();
        q1_2 = questionRepository.save(q1_2);

        Answer a1_2 = Answer.builder()
                .question(q1_2)
                .userAnswerText("SQL is relational with tables and schemas. NoSQL is like JSON documents, no strict tables, and is horizontally scalable.")
                .score(7)
                .confidenceScore(70)
                .aiExplanation("Correct base differences. Missed comparing ACID transactions and JOIN execution overheads.")
                .aiSuggestion("Mention ACID properties in SQL and BASE consistency in NoSQL.")
                .build();
        answerRepository.save(a1_2);

        Question q1_3 = Question.builder()
                .interview(int1)
                .category("BEHAVIORAL")
                .questionText("Describe a time you resolved a conflict within a group project.")
                .modelAnswer("Use STAR method. Describe situation, conflict, communication strategy, and positive outcome.")
                .weight(10)
                .orderIndex(2)
                .build();
        q1_3 = questionRepository.save(q1_3);

        Answer a1_3 = Answer.builder()
                .question(q1_3)
                .userAnswerText("During a web app project, two teammates disagreed on backend database choice. I set up a comparisons doc comparing SQL and MongoDB. We voted based on actual project metrics.")
                .score(8)
                .confidenceScore(80)
                .aiExplanation("Great use of technical comparison to resolve team conflicts objectively.")
                .aiSuggestion("Explicitly state the positive project outcome and what you learned from leading the meeting.")
                .build();
        answerRepository.save(a1_3);


        // 3. Seed Interview 2 (Java Backend Developer - Hard)
        Interview int2 = Interview.builder()
                .user(user)
                .jobRole("Java Backend Developer")
                .difficulty("HARD")
                .experienceLevel("MID")
                .totalScore(62)
                .durationMinutes(50)
                .startedAt(LocalDateTime.now().minusDays(1).minusHours(1))
                .completedAt(LocalDateTime.now().minusDays(1))
                .build();
        int2 = interviewRepository.save(int2);

        // Seed questions & answers for Int 2
        Question q2_1 = Question.builder()
                .interview(int2)
                .category("HR")
                .questionText("What are your long-term career goals in backend engineering?")
                .modelAnswer("A strong candidate talks about technical depth, architecture mastery, and mentoring junior engineers.")
                .weight(10)
                .orderIndex(0)
                .build();
        q2_1 = questionRepository.save(q2_1);

        Answer a2_1 = Answer.builder()
                .question(q2_1)
                .userAnswerText("I want to become a system architect and design scalable microservices systems.")
                .score(6)
                .confidenceScore(65)
                .aiExplanation("Ambitious goal, but answer was too brief. Needed more steps on how to get there.")
                .aiSuggestion("Detail specific milestones like mastering JVM internals or system design methodologies.")
                .build();
        answerRepository.save(a2_1);

        Question q2_2 = Question.builder()
                .interview(int2)
                .category("TECHNICAL")
                .questionText("How does Garbage Collection work in Java? Explain generational hypothesis.")
                .modelAnswer("Generational hypothesis states most objects die young. Divided into Young (Eden, Survivor) and Old generations. GC runs Minor on Young and Major on Old.")
                .weight(10)
                .orderIndex(1)
                .build();
        q2_2 = questionRepository.save(q2_2);

        Answer a2_2 = Answer.builder()
                .question(q2_2)
                .userAnswerText("Garbage collector finds objects that are not used and frees memory. Generational means it divides memory into young and old objects because young ones die fast.")
                .score(6)
                .confidenceScore(60)
                .aiExplanation("Correct basic generation hypothesis. Missed explaining Eden space, Survivor spaces, and how objects are promoted to old generation.")
                .aiSuggestion("Mention specific spaces (Eden, S0, S1) and GC algorithms like G1 or ZGC.")
                .build();
        answerRepository.save(a2_2);

        Question q2_3 = Question.builder()
                .interview(int2)
                .category("BEHAVIORAL")
                .questionText("Explain a scenario where you failed to meet a deadline. How did you handle it?")
                .modelAnswer(" STAR method. Take accountability, explain communication, recovery strategy, and learning.")
                .weight(10)
                .orderIndex(2)
                .build();
        q2_3 = questionRepository.save(q2_3);

        Answer a2_3 = Answer.builder()
                .question(q2_3)
                .userAnswerText("I was building a feature, but had issues with CORS configs. I missed the dev deadline by one day, but I updated my team in Slack immediately.")
                .score(7)
                .confidenceScore(70)
                .aiExplanation("Good team communications. It's positive that you updated them via Slack.")
                .aiSuggestion("Explain what precautions you now take to ensure future blockers are communicated even earlier.")
                .build();
        answerRepository.save(a2_3);

        System.out.println(">>> SEEDING COMPLETED SUCCESSFULLY.");
    }
}
