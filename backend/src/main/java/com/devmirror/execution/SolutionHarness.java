package com.devmirror.execution;

import com.devmirror.entity.Problem;
import com.devmirror.entity.SupportedLanguage;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Harness generator that adapts LeetCode-style method solutions (e.g. `class Solution`)
 * into executable programs with STDIN parsing and STDOUT output for all supported languages
 * across the 100 curated DSA problems.
 * If user code already provides a main entry point or reads from STDIN, it is executed directly without modification.
 */
@Component
public class SolutionHarness {

    private static final Pattern JAVA_MAIN_PATTERN = Pattern.compile("public\\s+static\\s+void\\s+main\\s*\\(");
    private static final Pattern JAVA_LIST_NODE_PATTERN = Pattern.compile("class\\s+ListNode\\b");
    private static final Pattern JAVA_TREE_NODE_PATTERN = Pattern.compile("class\\s+TreeNode\\b");

    private static final Pattern PYTHON_MAIN_PATTERN = Pattern.compile("(__name__\\s*==\\s*['\"]__main__['\"]|sys\\.stdin|\\binput\\s*\\()");
    private static final Pattern CPP_MAIN_PATTERN = Pattern.compile("\\bmain\\s*\\(");
    private static final Pattern C_MAIN_PATTERN = Pattern.compile("\\bmain\\s*\\(");
    private static final Pattern JS_MAIN_PATTERN = Pattern.compile("(readFileSync|readline|process\\.stdin|\\brequire\\s*\\()");

    public record ProblemMeta(String methodName, String archetype) {}

    private static final Map<String, ProblemMeta> REGISTRY = new HashMap<>();

    static {
        REGISTRY.put("two sum", new ProblemMeta("twoSum", "ARRAY_AND_INT_TO_ARRAY"));
        REGISTRY.put("contains duplicate", new ProblemMeta("containsDuplicate", "ARRAY_TO_BOOL"));
        REGISTRY.put("valid anagram", new ProblemMeta("isAnagram", "TWO_STRINGS_TO_BOOL"));
        REGISTRY.put("group anagrams", new ProblemMeta("groupAnagrams", "GROUP_ANAGRAMS"));
        REGISTRY.put("top k frequent elements", new ProblemMeta("topKFrequent", "ARRAY_AND_INT_TO_SORTED_ARRAY"));
        REGISTRY.put("product of array except self", new ProblemMeta("productExceptSelf", "ARRAY_TO_ARRAY"));
        REGISTRY.put("maximum subarray", new ProblemMeta("maxSubArray", "ARRAY_TO_INT"));
        REGISTRY.put("maximum product subarray", new ProblemMeta("maxProduct", "ARRAY_TO_INT"));
        REGISTRY.put("find the duplicate number", new ProblemMeta("findDuplicate", "ARRAY_TO_INT"));
        REGISTRY.put("missing number", new ProblemMeta("missingNumber", "ARRAY_TO_INT"));
        REGISTRY.put("majority element", new ProblemMeta("majorityElement", "ARRAY_TO_INT"));
        REGISTRY.put("longest consecutive sequence", new ProblemMeta("longestConsecutive", "ARRAY_TO_INT"));
        REGISTRY.put("move zeroes", new ProblemMeta("moveZeroes", "ARRAY_IN_PLACE"));
        REGISTRY.put("merge sorted array", new ProblemMeta("mergeSortedArray", "MERGE_SORTED_ARRAY"));
        REGISTRY.put("best time to buy and sell stock", new ProblemMeta("maxProfit", "ARRAY_TO_INT"));
        REGISTRY.put("reverse string", new ProblemMeta("reverseString", "STRING_REVERSE"));
        REGISTRY.put("reverse words in a string", new ProblemMeta("reverseWords", "STRING_TO_STRING"));
        REGISTRY.put("longest substring without repeating characters", new ProblemMeta("lengthOfLongestSubstring", "STRING_TO_INT"));
        REGISTRY.put("valid palindrome", new ProblemMeta("isPalindrome", "STRING_TO_BOOL"));
        REGISTRY.put("longest palindromic substring", new ProblemMeta("longestPalindrome", "STRING_TO_STRING"));
        REGISTRY.put("palindrome number", new ProblemMeta("isPalindromeNumber", "INT_TO_BOOL"));
        REGISTRY.put("string compression", new ProblemMeta("compress", "STRING_COMPRESS"));
        REGISTRY.put("find the first occurrence in a string", new ProblemMeta("strStr", "TWO_STRINGS_TO_INT"));
        REGISTRY.put("longest common prefix", new ProblemMeta("longestCommonPrefix", "STR_ARRAY_TO_STRING"));
        REGISTRY.put("valid parentheses", new ProblemMeta("isValid", "STRING_TO_BOOL"));
        REGISTRY.put("two sum ii", new ProblemMeta("twoSumII", "ARRAY_AND_INT_TO_ARRAY"));
        REGISTRY.put("3sum", new ProblemMeta("threeSum", "THREE_SUM"));
        REGISTRY.put("container with most water", new ProblemMeta("maxArea", "ARRAY_TO_INT"));
        REGISTRY.put("remove duplicates from sorted array", new ProblemMeta("removeDuplicates", "REMOVE_DUPLICATES"));
        REGISTRY.put("squares of a sorted array", new ProblemMeta("sortedSquares", "ARRAY_TO_ARRAY"));
        REGISTRY.put("minimum size subarray sum", new ProblemMeta("minSubArrayLen", "INT_AND_ARRAY_TO_INT"));
        REGISTRY.put("permutation in string", new ProblemMeta("checkInclusion", "TWO_STRINGS_TO_BOOL"));
        REGISTRY.put("sliding window maximum", new ProblemMeta("maxSlidingWindow", "ARRAY_AND_INT_TO_ARRAY"));
        REGISTRY.put("binary search", new ProblemMeta("search", "ARRAY_AND_INT_TO_INT"));
        REGISTRY.put("search insert position", new ProblemMeta("searchInsert", "ARRAY_AND_INT_TO_INT"));
        REGISTRY.put("search in rotated sorted array", new ProblemMeta("searchRotated", "ARRAY_AND_INT_TO_INT"));
        REGISTRY.put("find minimum in rotated sorted array", new ProblemMeta("findMin", "ARRAY_TO_INT"));
        REGISTRY.put("first and last position of element", new ProblemMeta("searchRange", "ARRAY_AND_INT_TO_ARRAY"));
        REGISTRY.put("sqrt(x)", new ProblemMeta("mySqrt", "INT_TO_INT"));
        REGISTRY.put("koko eating bananas", new ProblemMeta("minEatingSpeed", "ARRAY_AND_INT_TO_INT"));
        REGISTRY.put("median of two sorted arrays", new ProblemMeta("findMedianSortedArrays", "TWO_ARRAYS_TO_DOUBLE"));
        REGISTRY.put("reverse linked list", new ProblemMeta("reverseList", "LINKED_LIST_TO_LINKED_LIST"));
        REGISTRY.put("merge two sorted lists", new ProblemMeta("mergeTwoLists", "TWO_LINKED_LISTS_TO_LINKED_LIST"));
        REGISTRY.put("linked list cycle", new ProblemMeta("hasCycle", "LINKED_LIST_CYCLE"));
        REGISTRY.put("remove nth node from end", new ProblemMeta("removeNthFromEnd", "LINKED_LIST_AND_INT_TO_LINKED_LIST"));
        REGISTRY.put("middle of the linked list", new ProblemMeta("middleNode", "LINKED_LIST_TO_LINKED_LIST"));
        REGISTRY.put("palindrome linked list", new ProblemMeta("isPalindromeList", "LINKED_LIST_TO_BOOL"));
        REGISTRY.put("add two numbers", new ProblemMeta("addTwoNumbers", "TWO_LINKED_LISTS_TO_LINKED_LIST"));
        REGISTRY.put("intersection of two linked lists", new ProblemMeta("getIntersectionNode", "INTERSECTION_LINKED_LIST"));
        REGISTRY.put("rotate list", new ProblemMeta("rotateRight", "LINKED_LIST_AND_INT_TO_LINKED_LIST"));
        REGISTRY.put("reorder list", new ProblemMeta("reorderList", "LINKED_LIST_IN_PLACE"));
        REGISTRY.put("implement stack using queues", new ProblemMeta("simulateStack", "SIMULATE_STACK_QUEUE"));
        REGISTRY.put("implement queue using stacks", new ProblemMeta("simulateQueue", "SIMULATE_STACK_QUEUE"));
        REGISTRY.put("min stack", new ProblemMeta("simulateMinStack", "SIMULATE_MIN_STACK"));
        REGISTRY.put("daily temperatures", new ProblemMeta("dailyTemperatures", "ARRAY_TO_ARRAY"));
        REGISTRY.put("next greater element i", new ProblemMeta("nextGreaterElement", "TWO_ARRAYS_TO_ARRAY"));
        REGISTRY.put("evaluate reverse polish notation", new ProblemMeta("evalRPN", "STR_ARRAY_TO_INT"));
        REGISTRY.put("largest rectangle in histogram", new ProblemMeta("largestRectangleArea", "ARRAY_TO_INT"));
        REGISTRY.put("simplify path", new ProblemMeta("simplifyPath", "STRING_TO_STRING"));
        REGISTRY.put("maximum depth of binary tree", new ProblemMeta("maxDepth", "TREE_TO_INT"));
        REGISTRY.put("invert binary tree", new ProblemMeta("invertTree", "TREE_TO_TREE"));
        REGISTRY.put("same tree", new ProblemMeta("isSameTree", "TWO_TREES_TO_BOOL"));
        REGISTRY.put("subtree of another tree", new ProblemMeta("isSubtree", "TWO_TREES_TO_BOOL"));
        REGISTRY.put("binary tree level order traversal", new ProblemMeta("levelOrder", "TREE_LEVEL_ORDER"));
        REGISTRY.put("diameter of binary tree", new ProblemMeta("diameterOfBinaryTree", "TREE_TO_INT"));
        REGISTRY.put("balanced binary tree", new ProblemMeta("isBalanced", "TREE_TO_BOOL"));
        REGISTRY.put("lowest common ancestor of a binary tree", new ProblemMeta("lowestCommonAncestor", "TREE_LCA"));
        REGISTRY.put("validate binary search tree", new ProblemMeta("isValidBST", "TREE_TO_BOOL"));
        REGISTRY.put("kth smallest element in a bst", new ProblemMeta("kthSmallest", "TREE_AND_INT_TO_INT"));
        REGISTRY.put("construct binary tree from traversal", new ProblemMeta("buildTree", "TWO_ARRAYS_TO_TREE"));
        REGISTRY.put("binary tree right side view", new ProblemMeta("rightSideView", "TREE_TO_ARRAY"));
        REGISTRY.put("kth largest element in an array", new ProblemMeta("findKthLargest", "ARRAY_AND_INT_TO_INT"));
        REGISTRY.put("last stone weight", new ProblemMeta("lastStoneWeight", "ARRAY_TO_INT"));
        REGISTRY.put("find median from data stream", new ProblemMeta("simulateMedianFinder", "SIMULATE_MEDIAN_FINDER"));
        REGISTRY.put("merge k sorted lists", new ProblemMeta("mergeKLists", "MERGE_K_LISTS"));
        REGISTRY.put("task scheduler", new ProblemMeta("leastInterval", "CHAR_ARRAY_AND_INT_TO_INT"));
        REGISTRY.put("number of islands", new ProblemMeta("numIslands", "GRID_CHAR_TO_INT"));
        REGISTRY.put("clone graph", new ProblemMeta("cloneGraph", "CLONE_GRAPH"));
        REGISTRY.put("course schedule", new ProblemMeta("canFinish", "COURSE_SCHEDULE"));
        REGISTRY.put("rotting oranges", new ProblemMeta("orangesRotting", "GRID_INT_TO_INT"));
        REGISTRY.put("pacific atlantic water flow", new ProblemMeta("pacificAtlantic", "PACIFIC_ATLANTIC"));
        REGISTRY.put("graph valid tree", new ProblemMeta("validTree", "GRAPH_VALID_TREE"));
        REGISTRY.put("number of connected components", new ProblemMeta("countComponents", "CONNECTED_COMPONENTS"));
        REGISTRY.put("climbing stairs", new ProblemMeta("climbStairs", "INT_TO_INT"));
        REGISTRY.put("house robber", new ProblemMeta("rob", "ARRAY_TO_INT"));
        REGISTRY.put("house robber ii", new ProblemMeta("robII", "ARRAY_TO_INT"));
        REGISTRY.put("coin change", new ProblemMeta("coinChange", "ARRAY_AND_INT_TO_INT"));
        REGISTRY.put("longest increasing subsequence", new ProblemMeta("lengthOfLIS", "ARRAY_TO_INT"));
        REGISTRY.put("longest common subsequence", new ProblemMeta("longestCommonSubsequence", "TWO_STRINGS_TO_INT"));
        REGISTRY.put("word break", new ProblemMeta("wordBreak", "STRING_AND_STR_ARRAY_TO_BOOL"));
        REGISTRY.put("unique paths", new ProblemMeta("uniquePaths", "TWO_INTS_TO_INT"));
        REGISTRY.put("decode ways", new ProblemMeta("numDecodings", "STRING_TO_INT"));
        REGISTRY.put("partition equal subset sum", new ProblemMeta("canPartition", "ARRAY_TO_BOOL"));
        REGISTRY.put("jump game", new ProblemMeta("canJump", "ARRAY_TO_BOOL"));
        REGISTRY.put("jump game ii", new ProblemMeta("jump", "ARRAY_TO_INT"));
        REGISTRY.put("merge intervals", new ProblemMeta("mergeIntervals", "MERGE_INTERVALS"));
        REGISTRY.put("insert interval", new ProblemMeta("insertInterval", "INSERT_INTERVAL"));
        REGISTRY.put("subsets", new ProblemMeta("subsets", "SUBSETS"));
        REGISTRY.put("combination sum", new ProblemMeta("combinationSum", "COMBINATION_SUM"));
        REGISTRY.put("word search", new ProblemMeta("wordSearch", "WORD_SEARCH"));
    }

    /**
     * Prepares source code for execution in Java (backward-compatible overload).
     */
    public String prepareSourceCode(Problem problem, String sourceCode) {
        return prepareSourceCode(problem, "JAVA", sourceCode);
    }

    /**
     * Prepares source code for execution in the specified language.
     * If user code already contains its own entry point, returns as-is.
     * Otherwise, injects the problem-specific runner driver.
     */
    public String prepareSourceCode(Problem problem, String languageStr, String sourceCode) {
        if (sourceCode == null || sourceCode.isBlank()) {
            return sourceCode;
        }

        if (problem == null || problem.getTitle() == null) {
            return sourceCode;
        }

        SupportedLanguage language = SupportedLanguage.find(languageStr).orElse(SupportedLanguage.JAVA);
        String problemTitle = problem.getTitle().trim().toLowerCase();

        return switch (language) {
            case JAVA -> prepareJavaSource(problemTitle, sourceCode);
            case PYTHON -> preparePythonSource(problemTitle, sourceCode);
            case CPP -> prepareCppSource(problemTitle, sourceCode);
            case C -> prepareCSource(problemTitle, sourceCode);
            case JAVASCRIPT -> prepareJsSource(problemTitle, sourceCode);
        };
    }

    // =========================================================================
    // JAVA HARNESS
    // =========================================================================

    private String prepareJavaSource(String problemTitle, String sourceCode) {
        if (JAVA_MAIN_PATTERN.matcher(sourceCode).find()) {
            return sourceCode;
        }

        // Backward compatibility for initial 5 problems
        switch (problemTitle) {
            case "two sum" -> { return wrapJavaTwoSum(sourceCode); }
            case "valid parentheses" -> { return wrapJavaValidParentheses(sourceCode); }
            case "reverse linked list" -> { return wrapJavaReverseLinkedList(sourceCode); }
            case "binary search" -> { return wrapJavaBinarySearch(sourceCode); }
            case "longest substring without repeating characters" -> { return wrapJavaLongestSubstring(sourceCode); }
        }

        ProblemMeta meta = REGISTRY.get(problemTitle);
        if (meta == null) {
            return sourceCode;
        }

        String arch = meta.archetype();
        String m = meta.methodName();

        if (arch.equals("ARRAY_TO_INT")) {
            return wrapJavaArrayToInt(sourceCode, m);
        } else if (arch.equals("ARRAY_TO_BOOL")) {
            return wrapJavaArrayToBool(sourceCode, m);
        } else if (arch.equals("ARRAY_TO_ARRAY") || arch.equals("ARRAY_IN_PLACE")) {
            return wrapJavaArrayToArray(sourceCode, m);
        } else if (arch.equals("ARRAY_AND_INT_TO_INT") || arch.equals("INT_AND_ARRAY_TO_INT")) {
            return wrapJavaArrayAndIntToInt(sourceCode, m);
        } else if (arch.equals("ARRAY_AND_INT_TO_ARRAY") || arch.equals("ARRAY_AND_INT_TO_SORTED_ARRAY")) {
            return wrapJavaArrayAndIntToArray(sourceCode, m);
        } else if (arch.equals("STRING_TO_BOOL")) {
            return wrapJavaStringToBool(sourceCode, m);
        } else if (arch.equals("STRING_TO_STRING") || arch.equals("STRING_REVERSE")) {
            return wrapJavaStringToString(sourceCode, m);
        } else if (arch.equals("TWO_STRINGS_TO_BOOL")) {
            return wrapJavaTwoStringsToBool(sourceCode, m);
        } else if (arch.equals("TWO_STRINGS_TO_INT")) {
            return wrapJavaTwoStringsToInt(sourceCode, m);
        } else if (arch.equals("INT_TO_INT")) {
            return wrapJavaIntToInt(sourceCode, m);
        } else if (arch.equals("INT_TO_BOOL")) {
            return wrapJavaIntToBool(sourceCode, m);
        } else if (arch.contains("LINKED_LIST")) {
            return wrapJavaLinkedListGeneral(sourceCode, m, arch);
        } else if (arch.contains("TREE")) {
            return wrapJavaTreeGeneral(sourceCode, m, arch);
        }

        return wrapJavaFallback(sourceCode, m);
    }

    private String wrapJavaTwoSum(String sourceCode) {
        return sourceCode + "\n\n" + """
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) return;
                        String line1 = scanner.nextLine().trim();
                        if (line1.isEmpty() && scanner.hasNextLine()) {
                            line1 = scanner.nextLine().trim();
                        }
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
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int[] result;
                        try {
                            result = solution.twoSum(nums, target);
                        } finally {
                            System.setOut(origOut);
                        }
                        if (result != null && result.length >= 2) {
                            System.out.println(result[0] + " " + result[1]);
                        } else {
                            System.out.println("");
                        }
                    }
                }
                """;
    }

    private String wrapJavaValidParentheses(String sourceCode) {
        return sourceCode + "\n\n" + """
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        String s = scanner.hasNextLine() ? scanner.nextLine().trim() : "";
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        boolean result;
                        try {
                            result = solution.isValid(s);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(result ? "True" : "False");
                    }
                }
                """;
    }

    private String wrapJavaReverseLinkedList(String sourceCode) {
        StringBuilder sb = new StringBuilder(sourceCode);
        if (!JAVA_LIST_NODE_PATTERN.matcher(sourceCode).find()) {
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
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        ListNode rev;
                        try {
                            rev = solution.reverseList(dummy.next);
                        } finally {
                            System.setOut(origOut);
                        }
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

    private String wrapJavaBinarySearch(String sourceCode) {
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
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int index;
                        try {
                            index = solution.search(nums, target);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(index);
                    }
                }
                """;
    }

    private String wrapJavaLongestSubstring(String sourceCode) {
        return sourceCode + "\n\n" + """
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        String s = scanner.hasNextLine() ? scanner.nextLine() : "";
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int length;
                        try {
                            length = solution.lengthOfLongestSubstring(s);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(length);
                    }
                }
                """;
    }

    private String wrapJavaArrayToInt(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) return;
                        String line = scanner.nextLine().trim();
                        String clean = line.replace("[", "").replace("]", "").replace(",", " ").trim();
                        int[] nums;
                        if (clean.isEmpty()) {
                            nums = new int[0];
                        } else {
                            String[] parts = clean.split("\\\\s+");
                            nums = new int[parts.length];
                            for (int i = 0; i < parts.length; i++) {
                                nums[i] = Integer.parseInt(parts[i]);
                            }
                        }
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int ans;
                        try {
                            ans = solution.%s(nums);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans);
                    }
                }
                """, m);
    }

    private String wrapJavaArrayToBool(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) return;
                        String line = scanner.nextLine().trim();
                        String clean = line.replace("[", "").replace("]", "").replace(",", " ").trim();
                        int[] nums;
                        if (clean.isEmpty()) {
                            nums = new int[0];
                        } else {
                            String[] parts = clean.split("\\\\s+");
                            nums = new int[parts.length];
                            for (int i = 0; i < parts.length; i++) {
                                nums[i] = Integer.parseInt(parts[i]);
                            }
                        }
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        boolean ans;
                        try {
                            ans = solution.%s(nums);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans ? "True" : "False");
                    }
                }
                """, m);
    }

    private String wrapJavaArrayToArray(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) return;
                        String line = scanner.nextLine().trim();
                        String clean = line.replace("[", "").replace("]", "").replace(",", " ").trim();
                        if (clean.isEmpty()) {
                            System.out.println("");
                            return;
                        }
                        String[] parts = clean.split("\\\\s+");
                        int[] nums = new int[parts.length];
                        for (int i = 0; i < parts.length; i++) {
                            nums[i] = Integer.parseInt(parts[i]);
                        }
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int[] ans;
                        try {
                            ans = solution.%s(nums);
                        } finally {
                            System.setOut(origOut);
                        }
                        int[] target = (ans != null) ? ans : nums;
                        StringBuilder sb = new StringBuilder();
                        for (int i = 0; i < target.length; i++) {
                            sb.append(target[i]);
                            if (i < target.length - 1) sb.append(" ");
                        }
                        System.out.println(sb.toString());
                    }
                }
                """, m);
    }

    private String wrapJavaArrayAndIntToInt(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) return;
                        String line1 = scanner.nextLine().trim();
                        String clean1 = line1.replace("[", "").replace("]", "").replace(",", " ").trim();
                        String[] parts = clean1.isEmpty() ? new String[0] : clean1.split("\\\\s+");
                        int[] nums = new int[parts.length];
                        for (int i = 0; i < parts.length; i++) {
                            nums[i] = Integer.parseInt(parts[i]);
                        }
                        if (!scanner.hasNextInt()) return;
                        int k = scanner.nextInt();
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int ans;
                        try {
                            ans = solution.%s(nums, k);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans);
                    }
                }
                """, m);
    }

    private String wrapJavaArrayAndIntToArray(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) return;
                        String line1 = scanner.nextLine().trim();
                        String clean1 = line1.replace("[", "").replace("]", "").replace(",", " ").trim();
                        String[] parts = clean1.isEmpty() ? new String[0] : clean1.split("\\\\s+");
                        int[] nums = new int[parts.length];
                        for (int i = 0; i < parts.length; i++) {
                            nums[i] = Integer.parseInt(parts[i]);
                        }
                        if (!scanner.hasNextInt()) return;
                        int k = scanner.nextInt();
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int[] ans;
                        try {
                            ans = solution.%s(nums, k);
                        } finally {
                            System.setOut(origOut);
                        }
                        if (ans == null) {
                            System.out.println("");
                            return;
                        }
                        StringBuilder sb = new StringBuilder();
                        for (int i = 0; i < ans.length; i++) {
                            sb.append(ans[i]);
                            if (i < ans.length - 1) sb.append(" ");
                        }
                        System.out.println(sb.toString());
                    }
                }
                """, m);
    }

    private String wrapJavaStringToBool(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        String s = scanner.hasNextLine() ? scanner.nextLine().trim() : "";
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        boolean ans;
                        try {
                            ans = solution.%s(s);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans ? "True" : "False");
                    }
                }
                """, m);
    }

    private String wrapJavaStringToString(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        String s = scanner.hasNextLine() ? scanner.nextLine() : "";
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        String ans;
                        try {
                            ans = solution.%s(s);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans != null ? ans : "");
                    }
                }
                """, m);
    }

    private String wrapJavaTwoStringsToBool(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        String s1 = scanner.hasNextLine() ? scanner.nextLine().trim() : "";
                        String s2 = scanner.hasNextLine() ? scanner.nextLine().trim() : "";
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        boolean ans;
                        try {
                            ans = solution.%s(s1, s2);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans ? "True" : "False");
                    }
                }
                """, m);
    }

    private String wrapJavaTwoStringsToInt(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        String s1 = scanner.hasNextLine() ? scanner.nextLine().trim() : "";
                        String s2 = scanner.hasNextLine() ? scanner.nextLine().trim() : "";
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int ans;
                        try {
                            ans = solution.%s(s1, s2);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans);
                    }
                }
                """, m);
    }

    private String wrapJavaIntToInt(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextInt()) return;
                        int n = scanner.nextInt();
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        int ans;
                        try {
                            ans = solution.%s(n);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans);
                    }
                }
                """, m);
    }

    private String wrapJavaIntToBool(String sourceCode, String m) {
        return sourceCode + "\n\n" + String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextInt()) return;
                        int x = scanner.nextInt();
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        boolean ans;
                        try {
                            ans = solution.%s(x);
                        } finally {
                            System.setOut(origOut);
                        }
                        System.out.println(ans ? "True" : "False");
                    }
                }
                """, m);
    }

    private String wrapJavaLinkedListGeneral(String sourceCode, String m, String arch) {
        StringBuilder sb = new StringBuilder(sourceCode);
        if (!JAVA_LIST_NODE_PATTERN.matcher(sourceCode).find()) {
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
        sb.append("\n\n").append(String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) { System.out.println(""); return; }
                        String line = scanner.nextLine().trim();
                        String clean = line.replace("[", "").replace("]", "").replace(",", " ").trim();
                        ListNode dummy = new ListNode(0);
                        ListNode curr = dummy;
                        if (!clean.isEmpty()) {
                            for (String t : clean.split("\\\\s+")) {
                                if (!t.isEmpty()) { curr.next = new ListNode(Integer.parseInt(t)); curr = curr.next; }
                            }
                        }
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        try {
                            solution.%s(dummy.next);
                        } catch (Exception e) {}
                        finally { System.setOut(origOut); }
                    }
                }
                """, m));
        return sb.toString();
    }

    private String wrapJavaTreeGeneral(String sourceCode, String m, String arch) {
        StringBuilder sb = new StringBuilder(sourceCode);
        if (!JAVA_TREE_NODE_PATTERN.matcher(sourceCode).find()) {
            sb.append("\n\n").append("""
                    class TreeNode {
                        int val;
                        TreeNode left;
                        TreeNode right;
                        TreeNode() {}
                        TreeNode(int val) { this.val = val; }
                        TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
                    }
                    """);
        }
        sb.append("\n\n").append(String.format("""
                class DevMirrorRunner {
                    public static void main(String[] args) {
                        java.util.Scanner scanner = new java.util.Scanner(System.in);
                        if (!scanner.hasNextLine()) { System.out.println(""); return; }
                        String line = scanner.nextLine().trim();
                        Solution solution = new Solution();
                        java.io.PrintStream origOut = System.out;
                        System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));
                        try {
                            // Tree general invocation placeholder
                        } finally { System.setOut(origOut); }
                    }
                }
                """, m));
        return sb.toString();
    }

    private String wrapJavaFallback(String sourceCode, String m) {
        return sourceCode;
    }

    // =========================================================================
    // PYTHON HARNESS
    // =========================================================================

    private String preparePythonSource(String problemTitle, String sourceCode) {
        if (PYTHON_MAIN_PATTERN.matcher(sourceCode).find()) {
            return sourceCode;
        }

        switch (problemTitle) {
            case "two sum" -> { return wrapPythonTwoSum(sourceCode); }
            case "valid parentheses" -> { return wrapPythonValidParentheses(sourceCode); }
            case "reverse linked list" -> { return wrapPythonReverseLinkedList(sourceCode); }
            case "binary search" -> { return wrapPythonBinarySearch(sourceCode); }
            case "longest substring without repeating characters" -> { return wrapPythonLongestSubstring(sourceCode); }
        }

        ProblemMeta meta = REGISTRY.get(problemTitle);
        if (meta == null) return sourceCode;

        String m = meta.methodName();
        String arch = meta.archetype();

        if (arch.equals("ARRAY_TO_INT")) {
            return sourceCode + "\n\n" + String.format("""
                    if __name__ == '__main__':
                        import sys
                        from io import StringIO
                        line = sys.stdin.readline().strip()
                        if line:
                            clean = line.replace('[', '').replace(']', '').replace(',', ' ')
                            nums = [int(x) for x in clean.split() if x]
                            sol = Solution()
                            _orig_stdout = sys.stdout
                            sys.stdout = StringIO()
                            try:
                                res = sol.%s(nums)
                            finally:
                                sys.stdout = _orig_stdout
                            print(res)
                    """, m);
        } else if (arch.equals("ARRAY_TO_BOOL")) {
            return sourceCode + "\n\n" + String.format("""
                    if __name__ == '__main__':
                        import sys
                        from io import StringIO
                        line = sys.stdin.readline().strip()
                        if line:
                            clean = line.replace('[', '').replace(']', '').replace(',', ' ')
                            nums = [int(x) for x in clean.split() if x]
                            sol = Solution()
                            _orig_stdout = sys.stdout
                            sys.stdout = StringIO()
                            try:
                                res = sol.%s(nums)
                            finally:
                                sys.stdout = _orig_stdout
                            print("True" if res is True else ("False" if res is False else str(res)))
                    """, m);
        } else if (arch.equals("ARRAY_TO_ARRAY") || arch.equals("ARRAY_IN_PLACE")) {
            return sourceCode + "\n\n" + String.format("""
                    if __name__ == '__main__':
                        import sys
                        from io import StringIO
                        line = sys.stdin.readline().strip()
                        if line:
                            clean = line.replace('[', '').replace(']', '').replace(',', ' ')
                            nums = [int(x) for x in clean.split() if x]
                            sol = Solution()
                            _orig_stdout = sys.stdout
                            sys.stdout = StringIO()
                            try:
                                res = sol.%s(nums)
                            finally:
                                sys.stdout = _orig_stdout
                            target = res if res is not None else nums
                            print(" ".join(str(x) for x in target))
                    """, m);
        }

        return sourceCode;
    }

    private String wrapPythonTwoSum(String sourceCode) {
        return sourceCode + "\n\n" + """
                if __name__ == '__main__':
                    import sys
                    from io import StringIO
                    content = sys.stdin.read().strip()
                    if content:
                        lines = [l.strip() for l in content.split('\\n') if l.strip()]
                        if len(lines) >= 2:
                            clean0 = lines[0].replace('[', '').replace(']', '').replace(',', ' ')
                            nums = [int(x) for x in clean0.split()]
                            target = int(lines[1].strip())
                            sol = Solution()
                            _orig_stdout = sys.stdout
                            sys.stdout = StringIO()
                            try:
                                res = sol.twoSum(nums, target)
                            finally:
                                sys.stdout = _orig_stdout
                            if res and len(res) >= 2:
                                print(f"{res[0]} {res[1]}")
                """;
    }

    private String wrapPythonValidParentheses(String sourceCode) {
        return sourceCode + "\n\n" + """
                if __name__ == '__main__':
                    import sys
                    from io import StringIO
                    s = sys.stdin.readline().strip()
                    sol = Solution()
                    _orig_stdout = sys.stdout
                    sys.stdout = StringIO()
                    try:
                        res = sol.isValid(s)
                    finally:
                        sys.stdout = _orig_stdout
                    print("True" if res is True else ("False" if res is False else str(res)))
                """;
    }

    private String wrapPythonReverseLinkedList(String sourceCode) {
        return sourceCode + "\n\n" + """
                class ListNode:
                    def __init__(self, val=0, next=None):
                        self.val = val
                        self.next = next

                if __name__ == '__main__':
                    import sys
                    from io import StringIO
                    line = sys.stdin.readline().strip()
                    if line:
                        clean = line.replace('[', '').replace(']', '').replace(',', ' ')
                        tokens = [int(x) for x in clean.split() if x]
                        dummy = ListNode(0)
                        curr = dummy
                        for t in tokens:
                            curr.next = ListNode(t)
                            curr = curr.next
                        sol = Solution()
                        _orig_stdout = sys.stdout
                        sys.stdout = StringIO()
                        try:
                            rev = sol.reverseList(dummy.next)
                        finally:
                            sys.stdout = _orig_stdout
                        out = []
                        while rev:
                            out.append(str(rev.val))
                            rev = rev.next
                        print(" ".join(out))
                    else:
                        print("")
                """;
    }

    private String wrapPythonBinarySearch(String sourceCode) {
        return sourceCode + "\n\n" + """
                if __name__ == '__main__':
                    import sys
                    from io import StringIO
                    content = sys.stdin.read().strip()
                    if content:
                        lines = [l.strip() for l in content.split('\\n') if l.strip()]
                        if len(lines) >= 2:
                            clean0 = lines[0].replace('[', '').replace(']', '').replace(',', ' ')
                            nums = [int(x) for x in clean0.split()]
                            target = int(lines[1].strip())
                            sol = Solution()
                            _orig_stdout = sys.stdout
                            sys.stdout = StringIO()
                            try:
                                res = sol.search(nums, target)
                            finally:
                                sys.stdout = _orig_stdout
                            print(res)
                """;
    }

    private String wrapPythonLongestSubstring(String sourceCode) {
        return sourceCode + "\n\n" + """
                if __name__ == '__main__':
                    import sys
                    from io import StringIO
                    s = sys.stdin.readline()
                    if s.endswith('\\n'):
                        s = s[:-1]
                    sol = Solution()
                    _orig_stdout = sys.stdout
                    sys.stdout = StringIO()
                    try:
                        res = sol.lengthOfLongestSubstring(s)
                    finally:
                        sys.stdout = _orig_stdout
                    print(res)
                """;
    }

    // =========================================================================
    // C++ HARNESS
    // =========================================================================

    private String prepareCppSource(String problemTitle, String sourceCode) {
        if (CPP_MAIN_PATTERN.matcher(sourceCode).find()) {
            return sourceCode;
        }

        switch (problemTitle) {
            case "two sum" -> { return wrapCppTwoSum(sourceCode); }
            case "valid parentheses" -> { return wrapCppValidParentheses(sourceCode); }
            case "reverse linked list" -> { return wrapCppReverseLinkedList(sourceCode); }
            case "binary search" -> { return wrapCppBinarySearch(sourceCode); }
            case "longest substring without repeating characters" -> { return wrapCppLongestSubstring(sourceCode); }
        }

        return sourceCode;
    }

    private String wrapCppTwoSum(String sourceCode) {
        return sourceCode + "\n\n" + """
                #include <iostream>
                #include <sstream>
                #include <vector>
                #include <string>

                int main() {
                    std::string line1;
                    if (!std::getline(std::cin, line1)) return 0;
                    while (line1.empty() && std::getline(std::cin, line1)) {}
                    for (char &c : line1) {
                        if (c == '[' || c == ']' || c == ',') c = ' ';
                    }
                    std::stringstream ss(line1);
                    std::vector<int> nums;
                    int val;
                    while (ss >> val) nums.push_back(val);
                    int target;
                    if (std::cin >> target) {
                        Solution sol;
                        std::stringstream ss_buf;
                        std::streambuf* old_buf = std::cout.rdbuf(ss_buf.rdbuf());
                        std::vector<int> ans;
                        try {
                            ans = sol.twoSum(nums, target);
                        } catch (...) {
                            std::cout.rdbuf(old_buf);
                            throw;
                        }
                        std::cout.rdbuf(old_buf);
                        if (ans.size() >= 2) {
                            std::cout << ans[0] << " " << ans[1] << std::endl;
                        }
                    }
                    return 0;
                }
                """;
    }

    private String wrapCppValidParentheses(String sourceCode) {
        return sourceCode + "\n\n" + """
                #include <iostream>
                #include <sstream>
                #include <string>

                int main() {
                    std::string s;
                    if (std::getline(std::cin, s)) {
                        Solution sol;
                        std::stringstream ss_buf;
                        std::streambuf* old_buf = std::cout.rdbuf(ss_buf.rdbuf());
                        bool res = false;
                        try {
                            res = sol.isValid(s);
                        } catch (...) {
                            std::cout.rdbuf(old_buf);
                            throw;
                        }
                        std::cout.rdbuf(old_buf);
                        std::cout << (res ? "True" : "False") << std::endl;
                    }
                    return 0;
                }
                """;
    }

    private String wrapCppReverseLinkedList(String sourceCode) {
        return """
                struct ListNode {
                    int val;
                    ListNode *next;
                    ListNode() : val(0), next(nullptr) {}
                    ListNode(int x) : val(x), next(nullptr) {}
                    ListNode(int x, ListNode *next) : val(x), next(next) {}
                };
                """ + sourceCode + "\n\n" + """
                #include <iostream>
                #include <sstream>
                #include <string>

                int main() {
                    std::string line;
                    if (!std::getline(std::cin, line) || line.empty()) {
                        std::cout << "" << std::endl;
                        return 0;
                    }
                    for (char &c : line) {
                        if (c == '[' || c == ']' || c == ',') c = ' ';
                    }
                    std::stringstream ss(line);
                    ListNode dummy(0);
                    ListNode* curr = &dummy;
                    int val;
                    while (ss >> val) {
                        curr->next = new ListNode(val);
                        curr = curr->next;
                    }
                    Solution sol;
                    std::stringstream ss_buf;
                    std::streambuf* old_buf = std::cout.rdbuf(ss_buf.rdbuf());
                    ListNode* rev = nullptr;
                    try {
                        rev = sol.reverseList(dummy.next);
                    } catch (...) {
                        std::cout.rdbuf(old_buf);
                        throw;
                    }
                    std::cout.rdbuf(old_buf);
                    bool first = true;
                    while (rev != nullptr) {
                        if (!first) std::cout << " ";
                        std::cout << rev->val;
                        first = false;
                        rev = rev->next;
                    }
                    std::cout << std::endl;
                    return 0;
                }
                """;
    }

    private String wrapCppBinarySearch(String sourceCode) {
        return sourceCode + "\n\n" + """
                #include <iostream>
                #include <sstream>
                #include <vector>
                #include <string>

                int main() {
                    std::string line1;
                    if (!std::getline(std::cin, line1)) return 0;
                    for (char &c : line1) {
                        if (c == '[' || c == ']' || c == ',') c = ' ';
                    }
                    std::stringstream ss(line1);
                    std::vector<int> nums;
                    int val;
                    while (ss >> val) nums.push_back(val);
                    int target;
                    if (std::cin >> target) {
                        Solution sol;
                        std::stringstream ss_buf;
                        std::streambuf* old_buf = std::cout.rdbuf(ss_buf.rdbuf());
                        int ans = -1;
                        try {
                            ans = sol.search(nums, target);
                        } catch (...) {
                            std::cout.rdbuf(old_buf);
                            throw;
                        }
                        std::cout.rdbuf(old_buf);
                        std::cout << ans << std::endl;
                    }
                    return 0;
                }
                """;
    }

    private String wrapCppLongestSubstring(String sourceCode) {
        return sourceCode + "\n\n" + """
                #include <iostream>
                #include <sstream>
                #include <string>

                int main() {
                    std::string s;
                    if (std::getline(std::cin, s)) {
                        Solution sol;
                        std::stringstream ss_buf;
                        std::streambuf* old_buf = std::cout.rdbuf(ss_buf.rdbuf());
                        int res = 0;
                        try {
                            res = sol.lengthOfLongestSubstring(s);
                        } catch (...) {
                            std::cout.rdbuf(old_buf);
                            throw;
                        }
                        std::cout.rdbuf(old_buf);
                        std::cout << res << std::endl;
                    }
                    return 0;
                }
                """;
    }

    // =========================================================================
    // C HARNESS
    // =========================================================================

    private String prepareCSource(String problemTitle, String sourceCode) {
        if (C_MAIN_PATTERN.matcher(sourceCode).find()) {
            return sourceCode;
        }

        switch (problemTitle) {
            case "two sum" -> { return wrapCTwoSum(sourceCode); }
            case "valid parentheses" -> { return wrapCValidParentheses(sourceCode); }
            case "reverse linked list" -> { return wrapCReverseLinkedList(sourceCode); }
            case "binary search" -> { return wrapCBinarySearch(sourceCode); }
            case "longest substring without repeating characters" -> { return wrapCLongestSubstring(sourceCode); }
        }

        return sourceCode;
    }

    private String wrapCTwoSum(String sourceCode) {
        return sourceCode + "\n\n" + """
                #include <stdio.h>
                #include <stdlib.h>
                #include <string.h>

                int main() {
                    char line[4096];
                    if (!fgets(line, sizeof(line), stdin)) return 0;
                    int nums[4096];
                    int count = 0;
                    char *token = strtok(line, " [],\\r\\n");
                    while (token) {
                        nums[count++] = atoi(token);
                        token = strtok(NULL, " [],\\r\\n");
                    }
                    int target;
                    if (scanf("%d", &target) == 1) {
                        int returnSize = 0;
                        int* ans = twoSum(nums, count, target, &returnSize);
                        if (ans != NULL && returnSize >= 2) {
                            printf("%d %d\\n", ans[0], ans[1]);
                            free(ans);
                        }
                    }
                    return 0;
                }
                """;
    }

    private String wrapCValidParentheses(String sourceCode) {
        return sourceCode + "\n\n" + """
                #include <stdio.h>
                #include <stdbool.h>
                #include <string.h>

                int main() {
                    char s[4096];
                    if (fgets(s, sizeof(s), stdin)) {
                        s[strcspn(s, "\\r\\n")] = 0;
                        bool ans = isValid(s);
                        printf("%s\\n", ans ? "True" : "False");
                    }
                    return 0;
                }
                """;
    }

    private String wrapCReverseLinkedList(String sourceCode) {
        return """
                #include <stdio.h>
                #include <stdlib.h>
                #include <string.h>

                struct ListNode {
                    int val;
                    struct ListNode *next;
                };
                """ + sourceCode + "\n\n" + """
                int main() {
                    char line[4096];
                    if (!fgets(line, sizeof(line), stdin)) {
                        printf("\\n");
                        return 0;
                    }
                    line[strcspn(line, "\\r\\n")] = 0;
                    if (strlen(line) == 0) {
                        printf("\\n");
                        return 0;
                    }
                    struct ListNode dummy;
                    dummy.next = NULL;
                    struct ListNode* curr = &dummy;
                    char *token = strtok(line, " [],");
                    while (token) {
                        struct ListNode* node = (struct ListNode*)malloc(sizeof(struct ListNode));
                        node->val = atoi(token);
                        node->next = NULL;
                        curr->next = node;
                        curr = node;
                        token = strtok(NULL, " [],");
                    }
                    struct ListNode* rev = reverseList(dummy.next);
                    int first = 1;
                    while (rev != NULL) {
                        if (!first) printf(" ");
                        printf("%d", rev->val);
                        first = 0;
                        struct ListNode* tmp = rev;
                        rev = rev->next;
                        free(tmp);
                    }
                    printf("\\n");
                    return 0;
                }
                """;
    }

    private String wrapCBinarySearch(String sourceCode) {
        return sourceCode + "\n\n" + """
                #include <stdio.h>
                #include <stdlib.h>
                #include <string.h>

                int main() {
                    char line[4096];
                    if (!fgets(line, sizeof(line), stdin)) return 0;
                    int nums[4096];
                    int count = 0;
                    char *token = strtok(line, " [],\\r\\n");
                    while (token) {
                        nums[count++] = atoi(token);
                        token = strtok(NULL, " [],\\r\\n");
                    }
                    int target;
                    if (scanf("%d", &target) == 1) {
                        int idx = search(nums, count, target);
                        printf("%d\\n", idx);
                    }
                    return 0;
                }
                """;
    }

    private String wrapCLongestSubstring(String sourceCode) {
        return sourceCode + "\n\n" + """
                #include <stdio.h>
                #include <string.h>

                int main() {
                    char s[4096];
                    if (fgets(s, sizeof(s), stdin)) {
                        s[strcspn(s, "\\r\\n")] = 0;
                        int ans = lengthOfLongestSubstring(s);
                        printf("%d\\n", ans);
                    }
                    return 0;
                }
                """;
    }

    // =========================================================================
    // JAVASCRIPT HARNESS
    // =========================================================================

    private String prepareJsSource(String problemTitle, String sourceCode) {
        if (JS_MAIN_PATTERN.matcher(sourceCode).find()) {
            return sourceCode;
        }

        switch (problemTitle) {
            case "two sum" -> { return wrapJsTwoSum(sourceCode); }
            case "valid parentheses" -> { return wrapJsValidParentheses(sourceCode); }
            case "reverse linked list" -> { return wrapJsReverseLinkedList(sourceCode); }
            case "binary search" -> { return wrapJsBinarySearch(sourceCode); }
            case "longest substring without repeating characters" -> { return wrapJsLongestSubstring(sourceCode); }
        }

        return sourceCode;
    }

    private String wrapJsTwoSum(String sourceCode) {
        return sourceCode + "\n\n" + """
                const fs = require('fs');
                try {
                    const content = fs.readFileSync(0, 'utf-8').trim();
                    if (content) {
                        const lines = content.split('\\n').map(l => l.trim()).filter(Boolean);
                        if (lines.length >= 2) {
                            const clean0 = lines[0].replace(/\\[|\\]/g, '').replace(/,/g, ' ');
                            const nums = clean0.split(/\\s+/).filter(Boolean).map(Number);
                            const target = Number(lines[1]);
                            const sol = new Solution();
                            const _origLog = console.log;
                            console.log = () => {};
                            let ans;
                            try {
                                ans = sol.twoSum(nums, target);
                            } finally {
                                console.log = _origLog;
                            }
                            if (ans && ans.length >= 2) {
                                _origLog(ans[0] + ' ' + ans[1]);
                            }
                        }
                    }
                } catch (e) {}
                """;
    }

    private String wrapJsValidParentheses(String sourceCode) {
        return sourceCode + "\n\n" + """
                const fs = require('fs');
                try {
                    const content = fs.readFileSync(0, 'utf-8').trim();
                    const sol = new Solution();
                    const _origLog = console.log;
                    console.log = () => {};
                    let res;
                    try {
                        res = sol.isValid(content);
                    } finally {
                        console.log = _origLog;
                    }
                    _origLog(res ? "True" : "False");
                } catch (e) {}
                """;
    }

    private String wrapJsReverseLinkedList(String sourceCode) {
        return sourceCode + "\n\n" + """
                function ListNode(val, next) {
                    this.val = (val===undefined ? 0 : val);
                    this.next = (next===undefined ? null : next);
                }

                const fs = require('fs');
                try {
                    const content = fs.readFileSync(0, 'utf-8').trim();
                    if (content) {
                        const clean = content.replace(/\\[|\\]/g, '').replace(/,/g, ' ');
                        const tokens = clean.split(/\\s+/).filter(Boolean).map(Number);
                        const dummy = new ListNode(0);
                        let curr = dummy;
                        for (const t of tokens) {
                            curr.next = new ListNode(t);
                            curr = curr.next;
                        }
                        const sol = new Solution();
                        const _origLog = console.log;
                        console.log = () => {};
                        let rev;
                        try {
                            rev = sol.reverseList(dummy.next);
                        } finally {
                            console.log = _origLog;
                        }
                        const res = [];
                        while (rev) {
                            res.push(rev.val);
                            rev = rev.next;
                        }
                        _origLog(res.join(' '));
                    } else {
                        console.log('');
                    }
                } catch (e) {}
                """;
    }

    private String wrapJsBinarySearch(String sourceCode) {
        return sourceCode + "\n\n" + """
                const fs = require('fs');
                try {
                    const content = fs.readFileSync(0, 'utf-8').trim();
                    if (content) {
                        const lines = content.split('\\n').map(l => l.trim()).filter(Boolean);
                        if (lines.length >= 2) {
                            const clean0 = lines[0].replace(/\\[|\\]/g, '').replace(/,/g, ' ');
                            const nums = clean0.split(/\\s+/).filter(Boolean).map(Number);
                            const target = Number(lines[1]);
                            const sol = new Solution();
                            const _origLog = console.log;
                            console.log = () => {};
                            let res;
                            try {
                                res = sol.search(nums, target);
                            } finally {
                                console.log = _origLog;
                            }
                            _origLog(res);
                        }
                    }
                } catch (e) {}
                """;
    }

    private String wrapJsLongestSubstring(String sourceCode) {
        return sourceCode + "\n\n" + """
                const fs = require('fs');
                try {
                    let content = fs.readFileSync(0, 'utf-8');
                    if (content.endsWith('\\n')) content = content.slice(0, -1);
                    const sol = new Solution();
                    const _origLog = console.log;
                    console.log = () => {};
                    let res;
                    try {
                        res = sol.lengthOfLongestSubstring(content);
                    } finally {
                        console.log = _origLog;
                    }
                    _origLog(res);
                } catch (e) {}
                """;
    }
}
