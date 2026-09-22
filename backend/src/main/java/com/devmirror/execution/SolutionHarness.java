package com.devmirror.execution;

import com.devmirror.entity.Problem;
import org.springframework.stereotype.Component;

import java.util.regex.Pattern;

/**
 * Harness generator that adapts LeetCode-style method solutions (e.g. `class Solution`)
 * into executable Java programs with `public static void main` reading from STDIN and printing to STDOUT.
 * If user code already provides a `public static void main` method, it is executed directly without modification.
 */
@Component
public class SolutionHarness {

    private static final Pattern MAIN_METHOD_PATTERN = Pattern.compile("public\\s+static\\s+void\\s+main\\s*\\(");
    private static final Pattern LIST_NODE_PATTERN = Pattern.compile("class\\s+ListNode\\b");

    /**
     * Prepares source code for execution. If code already contains `main`, returns as-is.
     * Otherwise, injects the problem-specific runner driver.
     */
    public String prepareSourceCode(Problem problem, String sourceCode) {
        if (sourceCode == null || sourceCode.isBlank()) {
            return sourceCode;
        }

        // If the user already provided their own main method, do not wrap
        if (MAIN_METHOD_PATTERN.matcher(sourceCode).find()) {
            return sourceCode;
        }

        if (problem == null || problem.getTitle() == null) {
            return sourceCode;
        }

        String problemTitle = problem.getTitle().trim().toLowerCase();

        return switch (problemTitle) {
            case "two sum" -> wrapTwoSum(sourceCode);
            case "valid parentheses" -> wrapValidParentheses(sourceCode);
            case "reverse linked list" -> wrapReverseLinkedList(sourceCode);
            case "binary search" -> wrapBinarySearch(sourceCode);
            case "longest substring without repeating characters" -> wrapLongestSubstring(sourceCode);
            default -> sourceCode;
        };
    }

    private String wrapTwoSum(String sourceCode) {
        return sourceCode + "\n\n" + """
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) return;
                        String line1 = scanner.nextLine().trim();
                        if (line1.isEmpty() && scanner.hasNextLine()) {
                            line1 = scanner.nextLine().trim();
                        }
                        // Support both "[2,7,11,15]" and "2 7 11 15"
                        String clean1 = line1.replace("[", "").replace("]", "").replace(",", " ").trim();
                        if (clean1.isEmpty()) return;
                        String[] parts = clean1.split("\\\\s+");
                        int[] nums = new int[parts.length];
                        for (int i = 0; i < parts.length; i++) {
                            nums[i] = Integer.parseInt(parts[i]);
                        }
                        if (!scanner.hasNextInt()) return;
                        int target = scanner.nextInt();
                        Solution solution = new Solution();
                        int[] result = solution.twoSum(nums, target);
                        if (result != null && result.length >= 2) {
                            System.out.println(result[0] + " " + result[1]);
                        } else {
                            System.out.println("");
                        }
                    }
                }
                """;
    }

    private String wrapValidParentheses(String sourceCode) {
        return sourceCode + "\n\n" + """
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        String s = scanner.hasNextLine() ? scanner.nextLine().trim() : "";
                        Solution solution = new Solution();
                        boolean result = solution.isValid(s);
                        System.out.println(result);
                    }
                }
                """;
    }

    private String wrapReverseLinkedList(String sourceCode) {
        StringBuilder sb = new StringBuilder(sourceCode);

        // Include ListNode definition if not already present
        if (!LIST_NODE_PATTERN.matcher(sourceCode).find()) {
            sb.append("\n\n").append("""
                    class ListNode {
                        int val;
                        ListNode next;
                        ListNode() {}
                        ListNode(int val) { this.val = val; }
                        ListNode(int val, ListNode next) { this.val = val; this.next = next; }
                    }
                    """);
        }

        sb.append("\n\n").append("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) {
                            System.out.println("");
                            return;
                        }
                        String line = scanner.nextLine().trim();
                        String clean = line.replace("[", "").replace("]", "").replace(",", " ").trim();
                        if (clean.isEmpty()) {
                            System.out.println("");
                            return;
                        }
                        String[] tokens = clean.split("\\\\s+");
                        ListNode dummy = new ListNode(0);
                        ListNode curr = dummy;
                        for (String t : tokens) {
                            if (!t.isEmpty()) {
                                curr.next = new ListNode(Integer.parseInt(t));
                                curr = curr.next;
                            }
                        }
                        Solution solution = new Solution();
                        ListNode rev = solution.reverseList(dummy.next);
                        StringBuilder out = new StringBuilder();
                        while (rev != null) {
                            out.append(rev.val);
                            if (rev.next != null) out.append(" ");
                            rev = rev.next;
                        }
                        System.out.println(out.toString());
                    }
                }
                """);
        return sb.toString();
    }

    private String wrapBinarySearch(String sourceCode) {
        return sourceCode + "\n\n" + """
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) return;
                        String line1 = scanner.nextLine().trim();
                        String clean1 = line1.replace("[", "").replace("]", "").replace(",", " ").trim();
                        String[] parts = clean1.split("\\\\s+");
                        int[] nums = new int[parts.length];
                        for (int i = 0; i < parts.length; i++) {
                            nums[i] = Integer.parseInt(parts[i]);
                        }
                        if (!scanner.hasNextInt()) return;
                        int target = scanner.nextInt();
                        Solution solution = new Solution();
                        int index = solution.search(nums, target);
                        System.out.println(index);
                    }
                }
                """;
    }

    private String wrapLongestSubstring(String sourceCode) {
        return sourceCode + "\n\n" + """
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        String s = scanner.hasNextLine() ? scanner.nextLine() : "";
                        Solution solution = new Solution();
                        int length = solution.lengthOfLongestSubstring(s);
                        System.out.println(length);
                    }
                }
                """;
    }
}
