package com.devmirror.config;

import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import com.devmirror.entity.TestCase;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.TestCaseRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * Startup seeder to initialize the coding problems dataset and test cases in PostgreSQL / development database.
 * Ensures the initial 5 coding challenges and their test cases exist idempotently without overwriting existing data.
 */
@Component
public class ProblemDataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(ProblemDataSeeder.class);

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;

    public ProblemDataSeeder(ProblemRepository problemRepository, TestCaseRepository testCaseRepository) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (problemRepository.count() == 0) {
            log.info("No coding problems detected. Seeding initial development problems dataset...");
            seedInitialProblems();
            log.info("Successfully seeded {} coding problems into the database.", problemRepository.count());
        } else {
            log.info("Coding problems already present in database (count: {}). Skipping problem seeding.", problemRepository.count());
        }

        if (testCaseRepository.count() == 0) {
            log.info("No test cases detected. Seeding test cases for problems...");
            seedTestCases();
            log.info("Successfully seeded {} test cases into the database.", testCaseRepository.count());
        } else {
            log.info("Test cases already present in database (count: {}). Skipping test case seeding.", testCaseRepository.count());
        }
    }

    /**
     * Seeds the standard baseline set of 5 foundational coding problems and their test cases.
     */
    public void seedInitialProblems() {
        List<Problem> initialProblems = List.of(
                new Problem(
                        "Two Sum",
                        "Given an integer array nums and an integer target, return indices of the two numbers such that they add up to target. Each input has exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
                        Difficulty.EASY,
                        Category.ARRAY,
                        "Java",
                        """
                        class Solution {
                            public int[] twoSum(int[] nums, int target) {
                                // Write your solution here
                                return new int[]{};
                            }
                        }
                        """.stripIndent(),
                        "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nOnly one valid answer exists."
                ),
                new Problem(
                        "Valid Parentheses",
                        "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Open brackets must be closed by the same type of brackets in the correct order, and every close bracket has a corresponding open bracket.",
                        Difficulty.EASY,
                        Category.STACK,
                        "Java",
                        """
                        class Solution {
                            public boolean isValid(String s) {
                                // Write your solution here
                                return false;
                            }
                        }
                        """.stripIndent(),
                        "1 <= s.length <= 10^4\ns consists only of parentheses '()[]{}'."
                ),
                new Problem(
                        "Reverse Linked List",
                        "Given the head of a singly linked list, reverse the list and return the reversed list's head.",
                        Difficulty.EASY,
                        Category.LINKED_LIST,
                        "Java",
                        """
                        /**
                          * Definition for singly-linked list.
                          * public class ListNode {
                          *     int val;
                          *     ListNode next;
                          *     ListNode() {}
                          *     ListNode(int val) { this.val = val; }
                          *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
                          * }
                          */
                        class Solution {
                            public ListNode reverseList(ListNode head) {
                                // Write your solution here
                                return null;
                            }
                        }
                        """.stripIndent(),
                        "The number of nodes in the list is in the range [0, 5000].\n-5000 <= Node.val <= 5000."
                ),
                new Problem(
                        "Binary Search",
                        "Given an array of integers nums which is sorted in ascending order and an integer target, write a function to search target in nums. If target exists, return its index; otherwise, return -1. Your algorithm must run in O(log n) runtime complexity.",
                        Difficulty.EASY,
                        Category.SEARCHING,
                        "Java",
                        """
                        class Solution {
                            public int search(int[] nums, int target) {
                                // Write your solution here
                                return -1;
                            }
                        }
                        """.stripIndent(),
                        "1 <= nums.length <= 10^4\n-10^4 < nums[i], target < 10^4\nAll integers in nums are unique.\nnums is sorted in ascending order."
                ),
                new Problem(
                        "Longest Substring Without Repeating Characters",
                        "Given a string s, find the length of the longest substring without repeating characters.",
                        Difficulty.MEDIUM,
                        Category.STRING,
                        "Java",
                        """
                        class Solution {
                            public int lengthOfLongestSubstring(String s) {
                                // Write your solution here
                                return 0;
                            }
                        }
                        """.stripIndent(),
                        "0 <= s.length <= 5 * 10^4\ns consists of English letters, digits, symbols, and spaces."
                )
        );

        problemRepository.saveAll(initialProblems);
        seedTestCases();
    }

    /**
     * Seeds public and hidden test cases for the foundational 5 problems.
     */
    public void seedTestCases() {
        List<Problem> problems = problemRepository.findAll();
        if (problems.isEmpty()) {
            return;
        }

        List<TestCase> testCases = new ArrayList<>();

        for (Problem problem : problems) {
            switch (problem.getTitle().trim().toLowerCase()) {
                case "two sum" -> {
                    testCases.add(new TestCase(problem, "2 7 11 15\n9", "0 1", false));
                    testCases.add(new TestCase(problem, "3 2 4\n6", "1 2", false));
                    testCases.add(new TestCase(problem, "3 3\n6", "0 1", false));
                    testCases.add(new TestCase(problem, "1 5 8 10 14\n19", "1 4", true));
                    testCases.add(new TestCase(problem, "-3 4 3 90\n0", "0 2", true));
                }
                case "valid parentheses" -> {
                    testCases.add(new TestCase(problem, "()", "true", false));
                    testCases.add(new TestCase(problem, "()[]{}", "true", false));
                    testCases.add(new TestCase(problem, "(]", "false", false));
                    testCases.add(new TestCase(problem, "([{}])", "true", true));
                    testCases.add(new TestCase(problem, "(((", "false", true));
                    testCases.add(new TestCase(problem, "]", "false", true));
                }
                case "reverse linked list" -> {
                    testCases.add(new TestCase(problem, "1 2 3 4 5", "5 4 3 2 1", false));
                    testCases.add(new TestCase(problem, "1 2", "2 1", false));
                    testCases.add(new TestCase(problem, "", "", false));
                    testCases.add(new TestCase(problem, "42", "42", true));
                    testCases.add(new TestCase(problem, "1 2 2 1", "1 2 2 1", true));
                }
                case "binary search" -> {
                    testCases.add(new TestCase(problem, "-1 0 3 5 9 12\n9", "4", false));
                    testCases.add(new TestCase(problem, "-1 0 3 5 9 12\n2", "-1", false));
                    testCases.add(new TestCase(problem, "5\n5", "0", false));
                    testCases.add(new TestCase(problem, "5\n2", "-1", true));
                    testCases.add(new TestCase(problem, "1 3 5 7 9\n1", "0", true));
                    testCases.add(new TestCase(problem, "1 3 5 7 9\n9", "4", true));
                }
                case "longest substring without repeating characters" -> {
                    testCases.add(new TestCase(problem, "abcabcbb", "3", false));
                    testCases.add(new TestCase(problem, "bbbbb", "1", false));
                    testCases.add(new TestCase(problem, "pwwkew", "3", false));
                    testCases.add(new TestCase(problem, "", "0", true));
                    testCases.add(new TestCase(problem, "abcdef", "6", true));
                    testCases.add(new TestCase(problem, "a b!a b!", "4", true));
                }
            }
        }

        if (!testCases.isEmpty()) {
            testCaseRepository.saveAll(testCases);
        }
    }
}
