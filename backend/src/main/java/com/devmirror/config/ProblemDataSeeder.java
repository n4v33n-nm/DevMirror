package com.devmirror.config;

import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import com.devmirror.entity.TestCase;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.TestCaseRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Startup seeder to initialize the coding problems dataset and test cases in PostgreSQL / development database.
 * Ensures the full 100 coding challenges catalog and their test cases exist idempotently without overwriting existing data.
 */
@Component
public class ProblemDataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(ProblemDataSeeder.class);

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final ObjectMapper objectMapper;

    public ProblemDataSeeder(ProblemRepository problemRepository, TestCaseRepository testCaseRepository) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.objectMapper = new ObjectMapper()
                .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    }

    @Override
    @Transactional
    public void run(String... args) {
        log.info("Checking problem repository status (current count: {})...", problemRepository.count());
        seedFromCatalog();
    }

    /**
     * Public method to seed initial problems. Kept for backward compatibility with integration tests.
     */
    @Transactional
    public void seedInitialProblems() {
        seedFromCatalog();
    }

    /**
     * Public method to seed test cases. Kept for backward compatibility with integration tests.
     */
    @Transactional
    public void seedTestCases() {
        seedFromCatalog();
    }

    /**
     * Seeds the complete 100-problem catalog and all test cases idempotently from /problems-catalog.json.
     * Preserves existing problem IDs and submissions while appending missing problems and test cases.
     */
    @Transactional
    public synchronized void seedFromCatalog() {
        try (InputStream is = getClass().getResourceAsStream("/problems-catalog.json")) {
            if (is == null) {
                log.warn("Catalog file /problems-catalog.json not found on classpath!");
                return;
            }

            List<CatalogProblemDto> catalog = objectMapper.readValue(is, new TypeReference<List<CatalogProblemDto>>() {});
            log.info("Loaded {} problems from catalog JSON.", catalog.size());

            int problemsAdded = 0;
            int testCasesAdded = 0;

            for (CatalogProblemDto dto : catalog) {
                if (dto.title == null || dto.title.isBlank()) {
                    continue;
                }

                String trimmedTitle = dto.title.trim();
                Optional<Problem> existingOpt = problemRepository.findByTitleIgnoreCase(trimmedTitle);
                Problem problem;

                if (existingOpt.isPresent()) {
                    problem = existingOpt.get();
                } else {
                    Difficulty diff = Difficulty.valueOf(dto.difficulty.toUpperCase());
                    Category cat = Category.valueOf(dto.category.toUpperCase());
                    String lang = (dto.supportedLanguage != null && !dto.supportedLanguage.isBlank())
                            ? dto.supportedLanguage : "Java";

                    problem = new Problem(
                            trimmedTitle,
                            dto.description != null ? dto.description.trim() : "",
                            diff,
                            cat,
                            lang,
                            dto.starterCode != null ? dto.starterCode : "",
                            dto.constraints != null ? dto.constraints.trim() : ""
                    );
                    problem = problemRepository.save(problem);
                    problemsAdded++;
                }

                if (dto.testCases != null && !dto.testCases.isEmpty()) {
                    List<TestCase> existingTestCases = testCaseRepository.findByProblemIdOrderByIdAsc(problem.getId());
                    Set<String> existingInputs = existingTestCases.stream()
                            .map(tc -> normalizeInput(tc.getInput()))
                            .collect(Collectors.toSet());

                    List<TestCase> newTestCases = new ArrayList<>();
                    for (CatalogTestCaseDto tcDto : dto.testCases) {
                        String normalizedInput = normalizeInput(tcDto.input);
                        if (!existingInputs.contains(normalizedInput)) {
                            newTestCases.add(new TestCase(
                                    problem,
                                    tcDto.input != null ? tcDto.input : "",
                                    tcDto.expectedOutput != null ? tcDto.expectedOutput : "",
                                    tcDto.hidden
                            ));
                            existingInputs.add(normalizedInput);
                        }
                    }

                    if (!newTestCases.isEmpty()) {
                        testCaseRepository.saveAll(newTestCases);
                        testCasesAdded += newTestCases.size();
                    }
                }
            }

            log.info("Catalog seeding finished. Added {} new problems, {} new test cases. Total problems in DB: {}, total test cases: {}",
                    problemsAdded, testCasesAdded, problemRepository.count(), testCaseRepository.count());

        } catch (Exception e) {
            log.error("Failed to seed problems from catalog", e);
            throw new RuntimeException("Problem catalog seeding failed: " + e.getMessage(), e);
        }
    }

    private String normalizeInput(String input) {
        if (input == null) return "";
        return input.replace("\r\n", "\n").trim();
    }

    public static class CatalogProblemDto {
        public int id;
        public String title;
        public String difficulty;
        public String category;
        public String description;
        public String constraints;
        public String starterCode;
        public String supportedLanguage;
        public List<CatalogTestCaseDto> testCases;
    }

    public static class CatalogTestCaseDto {
        public String input;
        public String expectedOutput;
        public boolean hidden;
    }
}
