// Problems 52 to 76: Stack and Queue (52-59), Trees (60-71), Heap and Priority Queue (72-76)

module.exports = [
  {
    id: 52,
    title: "Implement Stack Using Queues",
    difficulty: "EASY",
    category: "STACK",
    description: "Implement a last-in-first-out (LIFO) stack using only two queues. The implemented stack should support all the functions of a normal stack (push, top, pop, and empty). Operations are provided as space-separated command tokens: PUSH x, POP, TOP, EMPTY.",
    constraints: "1 <= x <= 9\nAt most 100 calls will be made to push, pop, top, and empty.\nAll the calls to pop and top are valid.",
    starterCode: `import java.util.*;\nclass MyStack {\n    public MyStack() {}\n    public void push(int x) {}\n    public int pop() { return 0; }\n    public int top() { return 0; }\n    public boolean empty() { return false; }\n}`,
    methodName: "simulateStack",
    archetype: "SIMULATE_STACK_QUEUE",
    testCases: [
      { input: "push 1, push 2, top, pop, empty", expectedOutput: "2 2 False", hidden: false },
      { input: "push 1, empty", expectedOutput: "False", hidden: false },
      { input: "push 10, push 20, top", expectedOutput: "20", hidden: false },
      { input: "push 1, push 2, push 3, top, pop, top", expectedOutput: "3 3 2", hidden: true },
      { input: "push 5, pop, empty", expectedOutput: "5 True", hidden: true },
      { input: "push 7, push 8, pop, top", expectedOutput: "8 7", hidden: true },
      { input: "push 1, push 2, push 3, pop, pop, pop", expectedOutput: "3 2 1", hidden: true },
      { input: "push 4, top, pop", expectedOutput: "4 4", hidden: true }
    ]
  },
  {
    id: 53,
    title: "Implement Queue Using Stacks",
    difficulty: "EASY",
    category: "QUEUE",
    description: "Implement a first-in-first-out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty). Operations are provided as space-separated command tokens: PUSH x, POP, PEEK, EMPTY.",
    constraints: "1 <= x <= 9\nAt most 100 calls will be made to push, pop, peek, and empty.\nAll the calls to pop and peek are valid.",
    starterCode: `import java.util.*;\nclass MyQueue {\n    public MyQueue() {}\n    public void push(int x) {}\n    public int pop() { return 0; }\n    public int peek() { return 0; }\n    public boolean empty() { return false; }\n}`,
    methodName: "simulateQueue",
    archetype: "SIMULATE_STACK_QUEUE",
    testCases: [
      { input: "push 1, push 2, peek, pop, empty", expectedOutput: "1 1 False", hidden: false },
      { input: "push 1, empty", expectedOutput: "False", hidden: false },
      { input: "push 10, push 20, peek", expectedOutput: "10", hidden: false },
      { input: "push 1, push 2, push 3, peek, pop, peek", expectedOutput: "1 1 2", hidden: true },
      { input: "push 5, pop, empty", expectedOutput: "5 True", hidden: true },
      { input: "push 7, push 8, pop, peek", expectedOutput: "7 8", hidden: true },
      { input: "push 1, push 2, push 3, pop, pop, pop", expectedOutput: "1 2 3", hidden: true },
      { input: "push 4, peek, pop", expectedOutput: "4 4", hidden: true }
    ]
  },
  {
    id: 54,
    title: "Min Stack",
    difficulty: "MEDIUM",
    category: "STACK",
    description: "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time. Implement the MinStack class with push(val), pop(), top(), and getMin().",
    constraints: "-2^31 <= val <= 2^31 - 1\nMethods pop, top and getMin operations will always be called on non-empty stacks.\nAt most 3 * 10^4 calls will be made to push, pop, top, and getMin.",
    starterCode: `import java.util.*;\nclass MinStack {\n    public MinStack() {}\n    public void push(int val) {}\n    public void pop() {}\n    public int top() { return 0; }\n    public int getMin() { return 0; }\n}`,
    methodName: "simulateMinStack",
    archetype: "SIMULATE_MIN_STACK",
    testCases: [
      { input: "push -2, push 0, push -3, getMin, pop, top, getMin", expectedOutput: "-3 0 -2", hidden: false },
      { input: "push 1, push 2, getMin", expectedOutput: "1", hidden: false },
      { input: "push 5, top, getMin", expectedOutput: "5 5", hidden: false },
      { input: "push 2, push 0, push 3, push 0, getMin, pop, getMin, pop, getMin, pop, getMin", expectedOutput: "0 0 0 2", hidden: true },
      { input: "push 10, push 20, push 5, getMin, pop, getMin", expectedOutput: "5 10", hidden: true },
      { input: "push -1, top, getMin", expectedOutput: "-1 -1", hidden: true },
      { input: "push 7, push 3, push 8, getMin, pop, getMin", expectedOutput: "3 3", hidden: true },
      { input: "push 1, push -1, push -1, pop, getMin", expectedOutput: "-1", hidden: true }
    ]
  },
  {
    id: 55,
    title: "Daily Temperatures",
    difficulty: "MEDIUM",
    category: "STACK",
    description: "Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.",
    constraints: "1 <= temperatures.length <= 10^5\n30 <= temperatures[i] <= 100",
    starterCode: `class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        // Write your solution here\n        return new int[]{};\n    }\n}`,
    methodName: "dailyTemperatures",
    archetype: "ARRAY_TO_ARRAY",
    testCases: [
      { input: "73 74 75 71 69 72 76 73", expectedOutput: "1 1 4 2 1 1 0 0", hidden: false },
      { input: "30 40 50 60", expectedOutput: "1 1 1 0", hidden: false },
      { input: "30 60 90", expectedOutput: "1 1 0", hidden: false },
      { input: "89 62 70 58 47 47 46 76 100 70", expectedOutput: "8 1 5 4 3 2 1 1 0 0", hidden: true },
      { input: "55 50 45", expectedOutput: "0 0 0", hidden: true },
      { input: "50", expectedOutput: "0", hidden: true },
      { input: "40 40 40 50", expectedOutput: "3 2 1 0", hidden: true },
      { input: "70 71 70 72", expectedOutput: "1 2 1 0", hidden: true }
    ]
  },
  {
    id: 56,
    title: "Next Greater Element I",
    difficulty: "EASY",
    category: "STACK",
    description: "The next greater element of some element x in an array is the first greater element that is to the right of x in the same array. You are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2. Return an array ans of length nums1.length such that ans[i] is the next greater element as described above.",
    constraints: "1 <= nums1.length <= nums2.length <= 1000\n0 <= nums1[i], nums2[i] <= 10^4\nAll integers in nums1 and nums2 are unique.\nAll the integers of nums1 also appear in nums2.",
    starterCode: `class Solution {\n    public int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        // Write your solution here\n        return new int[]{};\n    }\n}`,
    methodName: "nextGreaterElement",
    archetype: "TWO_ARRAYS_TO_ARRAY",
    testCases: [
      { input: "4 1 2\n1 3 4 2", expectedOutput: "-1 3 -1", hidden: false },
      { input: "2 4\n1 2 3 4", expectedOutput: "3 -1", hidden: false },
      { input: "1 3 5 2 4\n6 5 4 3 2 1 7", expectedOutput: "7 7 7 7 7", hidden: false },
      { input: "1\n1 2", expectedOutput: "2", hidden: true },
      { input: "2\n2 1", expectedOutput: "-1", hidden: true },
      { input: "1 2\n2 1", expectedOutput: "-1 -1", hidden: true },
      { input: "3 1\n2 3 5 1 0 4", expectedOutput: "5 4", hidden: true },
      { input: "4 2\n1 2 3 4 5", expectedOutput: "5 3", hidden: true }
    ]
  },
  {
    id: 57,
    title: "Evaluate Reverse Polish Notation",
    difficulty: "MEDIUM",
    category: "STACK",
    description: "You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation (Postfix notation). Evaluate the expression. Return an integer that represents the value of the expression.",
    constraints: "1 <= tokens.length <= 10^4\ntokens[i] is either an operator: \"+\", \"-\", \"*\", or \"/\", or an integer in the range [-200, 200].",
    starterCode: `class Solution {\n    public int evalRPN(String[] tokens) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "evalRPN",
    archetype: "STR_ARRAY_TO_INT",
    testCases: [
      { input: "2 1 + 3 *", expectedOutput: "9", hidden: false },
      { input: "4 13 5 / +", expectedOutput: "6", hidden: false },
      { input: "10 6 9 3 + -11 * / * 17 + 5 +", expectedOutput: "22", hidden: false },
      { input: "3", expectedOutput: "3", hidden: true },
      { input: "3 4 -", expectedOutput: "-1", hidden: true },
      { input: "5 2 * 3 +", expectedOutput: "13", hidden: true },
      { input: "15 7 1 1 + - / 3 * 2 1 1 + + -", expectedOutput: "5", hidden: true },
      { input: "0 3 /", expectedOutput: "0", hidden: true }
    ]
  },
  {
    id: 58,
    title: "Largest Rectangle in Histogram",
    difficulty: "HARD",
    category: "STACK",
    description: "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
    constraints: "1 <= heights.length <= 10^5\n0 <= heights[i] <= 10^4",
    starterCode: `class Solution {\n    public int largestRectangleArea(int[] heights) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "largestRectangleArea",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "2 1 5 6 2 3", expectedOutput: "10", hidden: false },
      { input: "2 4", expectedOutput: "4", hidden: false },
      { input: "1", expectedOutput: "1", hidden: false },
      { input: "0 9", expectedOutput: "9", hidden: true },
      { input: "2 1 2", expectedOutput: "3", hidden: true },
      { input: "5 4 1 2", expectedOutput: "8", hidden: true },
      { input: "1 2 3 4 5", expectedOutput: "9", hidden: true },
      { input: "2 2 2 2", expectedOutput: "8", hidden: true }
    ]
  },
  {
    id: 59,
    title: "Simplify Path",
    difficulty: "MEDIUM",
    category: "STACK",
    description: "Given an absolute path for a Unix-style file system, which begins with a slash '/', transform this path into its simplified canonical path.",
    constraints: "1 <= path.length <= 3000\npath consists of English letters, digits, period '.', slash '/' or '_'.\npath is a valid absolute Unix path.",
    starterCode: `class Solution {\n    public String simplifyPath(String path) {\n        // Write your solution here\n        return \"\";\n    }\n}`,
    methodName: "simplifyPath",
    archetype: "STRING_TO_STRING",
    testCases: [
      { input: "/home/", expectedOutput: "/home", hidden: false },
      { input: "/../", expectedOutput: "/", hidden: false },
      { input: "/home//foo/", expectedOutput: "/home/foo", hidden: false },
      { input: "/a/./b/../../c/", expectedOutput: "/c", hidden: true },
      { input: "/a/../../b/../c//.//", expectedOutput: "/c", hidden: true },
      { input: "/a//b////c/d//././/..", expectedOutput: "/a/b/c", hidden: true },
      { input: "/...", expectedOutput: "/...", hidden: true },
      { input: "/", expectedOutput: "/", hidden: true }
    ]
  },
  {
    id: 60,
    title: "Maximum Depth of Binary Tree",
    difficulty: "EASY",
    category: "TREE",
    description: "Given the root of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    constraints: "The number of nodes in the tree is in the range [0, 10^4].\n-100 <= Node.val <= 100",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public int maxDepth(TreeNode root) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "maxDepth",
    archetype: "TREE_TO_INT",
    testCases: [
      { input: "3 9 20 null null 15 7", expectedOutput: "3", hidden: false },
      { input: "1 null 2", expectedOutput: "2", hidden: false },
      { input: "", expectedOutput: "0", hidden: false },
      { input: "0", expectedOutput: "1", hidden: true },
      { input: "1 2 3 4 5", expectedOutput: "3", hidden: true },
      { input: "1 2 null 3 null 4", expectedOutput: "4", hidden: true },
      { input: "1 2 3 null null 4 5", expectedOutput: "3", hidden: true },
      { input: "1 2 3 4 null null null 5", expectedOutput: "4", hidden: true }
    ]
  },
  {
    id: 61,
    title: "Invert Binary Tree",
    difficulty: "EASY",
    category: "TREE",
    description: "Given the root of a binary tree, invert the tree, and return its root.",
    constraints: "The number of nodes in the tree is in the range [0, 100].\n-100 <= Node.val <= 100",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public TreeNode invertTree(TreeNode root) {\n        // Write your solution here\n        return null;\n    }\n}`,
    methodName: "invertTree",
    archetype: "TREE_TO_TREE",
    testCases: [
      { input: "4 2 7 1 3 6 9", expectedOutput: "4 7 2 9 6 3 1", hidden: false },
      { input: "2 1 3", expectedOutput: "2 3 1", hidden: false },
      { input: "", expectedOutput: "", hidden: false },
      { input: "1", expectedOutput: "1", hidden: true },
      { input: "1 2", expectedOutput: "1 null 2", hidden: true },
      { input: "1 null 2", expectedOutput: "1 2", hidden: true },
      { input: "3 1 4 null 2", expectedOutput: "3 4 1 2", hidden: true },
      { input: "5 3 8 1 4 7 9", expectedOutput: "5 8 3 9 7 4 1", hidden: true }
    ]
  },
  {
    id: 62,
    title: "Same Tree",
    difficulty: "EASY",
    category: "TREE",
    description: "Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.",
    constraints: "The number of nodes in both trees is in the range [0, 100].\n-10^4 <= Node.val <= 10^4",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "isSameTree",
    archetype: "TWO_TREES_TO_BOOL",
    testCases: [
      { input: "1 2 3\n1 2 3", expectedOutput: "True", hidden: false },
      { input: "1 2\n1 null 2", expectedOutput: "False", hidden: false },
      { input: "1 2 1\n1 1 2", expectedOutput: "False", hidden: false },
      { input: "\n", expectedOutput: "True", hidden: true },
      { input: "1\n1", expectedOutput: "True", hidden: true },
      { input: "1 2\n1 2", expectedOutput: "True", hidden: true },
      { input: "4 2 7\n4 2 8", expectedOutput: "False", hidden: true },
      { input: "1 2 null\n1 null 2", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 63,
    title: "Subtree of Another Tree",
    difficulty: "EASY",
    category: "TREE",
    description: "Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot and false otherwise.",
    constraints: "The number of nodes in the root tree is in the range [1, 2000].\nThe number of nodes in the subRoot tree is in the range [1, 1000].\n-10^4 <= root.val, subRoot.val <= 10^4",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public boolean isSubtree(TreeNode root, TreeNode subRoot) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "isSubtree",
    archetype: "TWO_TREES_TO_BOOL",
    testCases: [
      { input: "3 4 5 1 2\n4 1 2", expectedOutput: "True", hidden: false },
      { input: "3 4 5 1 2 null null null null 0\n4 1 2", expectedOutput: "False", hidden: false },
      { input: "1 1\n1", expectedOutput: "True", hidden: false },
      { input: "1\n1", expectedOutput: "True", hidden: true },
      { input: "1 2 3\n2", expectedOutput: "True", hidden: true },
      { input: "1 2 3\n3", expectedOutput: "True", hidden: true },
      { input: "1 2 3\n4", expectedOutput: "False", hidden: true },
      { input: "3 4 5 1 null 2\n4 1 2", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 64,
    title: "Binary Tree Level Order Traversal",
    difficulty: "MEDIUM",
    category: "TREE",
    description: "Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level). Each level is printed on a separate line.",
    constraints: "The number of nodes in the tree is in the range [0, 2000].\n-1000 <= Node.val <= 1000",
    starterCode: `import java.util.*;\n/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}`,
    methodName: "levelOrder",
    archetype: "TREE_LEVEL_ORDER",
    testCases: [
      { input: "3 9 20 null null 15 7", expectedOutput: "3\n9 20\n15 7", hidden: false },
      { input: "1", expectedOutput: "1", hidden: false },
      { input: "", expectedOutput: "", hidden: false },
      { input: "1 2 3 4 5", expectedOutput: "1\n2 3\n4 5", hidden: true },
      { input: "1 null 2 null 3", expectedOutput: "1\n2\n3", hidden: true },
      { input: "1 2 null 3 null", expectedOutput: "1\n2\n3", hidden: true },
      { input: "4 2 7 1 3 6 9", expectedOutput: "4\n2 7\n1 3 6 9", hidden: true },
      { input: "1 2 3 4 null null 5", expectedOutput: "1\n2 3\n4 5", hidden: true }
    ]
  },
  {
    id: 65,
    title: "Diameter of Binary Tree",
    difficulty: "EASY",
    category: "TREE",
    description: "Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root.",
    constraints: "The number of nodes in the tree is in the range [1, 10^4].\n-100 <= Node.val <= 100",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public int diameterOfBinaryTree(TreeNode root) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "diameterOfBinaryTree",
    archetype: "TREE_TO_INT",
    testCases: [
      { input: "1 2 3 4 5", expectedOutput: "3", hidden: false },
      { input: "1 2", expectedOutput: "1", hidden: false },
      { input: "1", expectedOutput: "0", hidden: false },
      { input: "1 2 3", expectedOutput: "2", hidden: true },
      { input: "2 3 null 1", expectedOutput: "2", hidden: true },
      { input: "4 -7 -3 null null -9 -3 9 -7 -4 null 6 null -6 -6 null null 0 6 5 null 9 null null -1 -4 null null null -2", expectedOutput: "8", hidden: true },
      { input: "1 2 null 3 null 4", expectedOutput: "3", hidden: true },
      { input: "1 2 3 4 null null 5", expectedOutput: "3", hidden: true }
    ]
  },
  {
    id: 66,
    title: "Balanced Binary Tree",
    difficulty: "EASY",
    category: "TREE",
    description: "Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.",
    constraints: "The number of nodes in the tree is in the range [0, 5000].\n-10^4 <= Node.val <= 10^4",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public boolean isBalanced(TreeNode root) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "isBalanced",
    archetype: "TREE_TO_BOOL",
    testCases: [
      { input: "3 9 20 null null 15 7", expectedOutput: "True", hidden: false },
      { input: "1 2 2 3 3 null null 4 4", expectedOutput: "False", hidden: false },
      { input: "", expectedOutput: "True", hidden: false },
      { input: "1", expectedOutput: "True", hidden: true },
      { input: "1 2", expectedOutput: "True", hidden: true },
      { input: "1 2 3", expectedOutput: "True", hidden: true },
      { input: "1 2 null 3 null", expectedOutput: "False", hidden: true },
      { input: "1 2 2 3 null null 3 4 null null 4", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 67,
    title: "Lowest Common Ancestor of a Binary Tree",
    difficulty: "MEDIUM",
    category: "TREE",
    description: "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree. The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants.",
    constraints: "The number of nodes in the tree is in the range [2, 10^5].\n-10^9 <= Node.val <= 10^9\nAll Node.val are unique.\np != q\np and q will exist in the tree.",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode(int x) { val = x; }\n * }\n */\nclass Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        // Write your solution here\n        return null;\n    }\n}`,
    methodName: "lowestCommonAncestor",
    archetype: "TREE_LCA",
    testCases: [
      { input: "3 5 1 6 2 0 8 null null 7 4\n5\n1", expectedOutput: "3", hidden: false },
      { input: "3 5 1 6 2 0 8 null null 7 4\n5\n4", expectedOutput: "5", hidden: false },
      { input: "1 2\n1\n2", expectedOutput: "1", hidden: false },
      { input: "1 2 3\n2\n3", expectedOutput: "1", hidden: true },
      { input: "6 2 8 0 4 7 9 null null 3 5\n2\n8", expectedOutput: "6", hidden: true },
      { input: "6 2 8 0 4 7 9 null null 3 5\n2\n4", expectedOutput: "2", hidden: true },
      { input: "2 1 3\n1\n3", expectedOutput: "2", hidden: true },
      { input: "5 3 6 2 4 null null 1\n1\n4", expectedOutput: "3", hidden: true }
    ]
  },
  {
    id: 68,
    title: "Validate Binary Search Tree",
    difficulty: "MEDIUM",
    category: "TREE",
    description: "Given the root of a binary tree, determine if it is a valid binary search tree (BST). A valid BST is defined as follows: The left subtree of a node contains only nodes with keys strictly less than the node's key. The right subtree of a node contains only nodes with keys strictly greater than the node's key. Both the left and right subtrees must also be binary search trees.",
    constraints: "The number of nodes in the tree is in the range [1, 10^4].\n-2^31 <= Node.val <= 2^31 - 1",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public boolean isValidBST(TreeNode root) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "isValidBST",
    archetype: "TREE_TO_BOOL",
    testCases: [
      { input: "2 1 3", expectedOutput: "True", hidden: false },
      { input: "5 1 4 null null 3 6", expectedOutput: "False", hidden: false },
      { input: "1", expectedOutput: "True", hidden: false },
      { input: "2 2 2", expectedOutput: "False", hidden: true },
      { input: "5 4 6 null null 3 7", expectedOutput: "False", hidden: true },
      { input: "10 5 15 null null 6 20", expectedOutput: "False", hidden: true },
      { input: "2147483647", expectedOutput: "True", hidden: true },
      { input: "3 1 5 0 2 4 6", expectedOutput: "True", hidden: true }
    ]
  },
  {
    id: 69,
    title: "Kth Smallest Element in a BST",
    difficulty: "MEDIUM",
    category: "TREE",
    description: "Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.",
    constraints: "The number of nodes in the tree is n.\n1 <= k <= n <= 10^4\n0 <= Node.val <= 10^4",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "kthSmallest",
    archetype: "TREE_AND_INT_TO_INT",
    testCases: [
      { input: "3 1 4 null 2\n1", expectedOutput: "1", hidden: false },
      { input: "5 3 6 2 4 null null 1\n3", expectedOutput: "3", hidden: false },
      { input: "2 1 3\n2", expectedOutput: "2", hidden: false },
      { input: "1\n1", expectedOutput: "1", hidden: true },
      { input: "4 2 6 1 3 5 7\n4", expectedOutput: "4", hidden: true },
      { input: "4 2 6 1 3 5 7\n7", expectedOutput: "7", hidden: true },
      { input: "3 1 4 null 2\n3", expectedOutput: "3", hidden: true },
      { input: "10 5 15\n1", expectedOutput: "5", hidden: true }
    ]
  },
  {
    id: 70,
    title: "Construct Binary Tree from Traversal",
    difficulty: "MEDIUM",
    category: "TREE",
    description: "Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree (printed as level order traversal).",
    constraints: "1 <= preorder.length <= 3000\ninorder.length == preorder.length\n-3000 <= preorder[i], inorder[i] <= 3000\npreorder and inorder consist of unique values.",
    starterCode: `/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public TreeNode buildTree(int[] preorder, int[] inorder) {\n        // Write your solution here\n        return null;\n    }\n}`,
    methodName: "buildTree",
    archetype: "TWO_ARRAYS_TO_TREE",
    testCases: [
      { input: "3 9 20 15 7\n9 3 15 20 7", expectedOutput: "3 9 20 null null 15 7", hidden: false },
      { input: "-1\n-1", expectedOutput: "-1", hidden: false },
      { input: "1 2 3\n2 1 3", expectedOutput: "1 2 3", hidden: false },
      { input: "1 2\n2 1", expectedOutput: "1 2", hidden: true },
      { input: "1 2\n1 2", expectedOutput: "1 null 2", hidden: true },
      { input: "1 2 4 5 3 6 7\n4 2 5 1 6 3 7", expectedOutput: "1 2 3 4 5 6 7", hidden: true },
      { input: "2 1 3\n1 2 3", expectedOutput: "2 1 3", hidden: true },
      { input: "5 4 3 2 1\n1 2 3 4 5", expectedOutput: "5 4 null 3 null 2 null 1", hidden: true }
    ]
  },
  {
    id: 71,
    title: "Binary Tree Right Side View",
    difficulty: "MEDIUM",
    category: "TREE",
    description: "Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.",
    constraints: "The number of nodes in the tree is in the range [0, 100].\n-100 <= Node.val <= 100",
    starterCode: `import java.util.*;\n/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}`,
    methodName: "rightSideView",
    archetype: "TREE_TO_ARRAY",
    testCases: [
      { input: "1 2 3 null 5 null 4", expectedOutput: "1 3 4", hidden: false },
      { input: "1 null 3", expectedOutput: "1 3", hidden: false },
      { input: "", expectedOutput: "", hidden: false },
      { input: "1 2", expectedOutput: "1 2", hidden: true },
      { input: "1 2 3 4", expectedOutput: "1 3 4", hidden: true },
      { input: "1 2 3 4 5 6 7", expectedOutput: "1 3 7", hidden: true },
      { input: "42", expectedOutput: "42", hidden: true },
      { input: "1 2 null 3 null 4", expectedOutput: "1 2 3 4", hidden: true }
    ]
  },
  {
    id: 72,
    title: "Kth Largest Element in an Array",
    difficulty: "MEDIUM",
    category: "HEAP",
    description: "Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in the sorted order, not the kth distinct element. Can you solve it without sorting?",
    constraints: "1 <= k <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4",
    starterCode: `class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "findKthLargest",
    archetype: "ARRAY_AND_INT_TO_INT",
    testCases: [
      { input: "3 2 1 5 6 4\n2", expectedOutput: "5", hidden: false },
      { input: "3 2 3 1 2 4 5 5 6\n4", expectedOutput: "4", hidden: false },
      { input: "1\n1", expectedOutput: "1", hidden: false },
      { input: "7 10 4 3 20 15\n3", expectedOutput: "10", hidden: true },
      { input: "7 10 4 3 20 15\n4", expectedOutput: "7", hidden: true },
      { input: "2 1\n1", expectedOutput: "2", hidden: true },
      { input: "-1 -1\n2", expectedOutput: "-1", hidden: true },
      { input: "99 99\n1", expectedOutput: "99", hidden: true }
    ]
  },
  {
    id: 73,
    title: "Last Stone Weight",
    difficulty: "EASY",
    category: "HEAP",
    description: "You are given an array of integers stones where stones[i] is the weight of the ith stone. We are playing a game with the stones: each turn we choose the heaviest two stones with weights x and y with x <= y. If x == y, both stones are destroyed. If x != y, the stone of weight x is destroyed, and the stone of weight y has new weight y - x. At the end of the game, there is at most one stone left. Return the weight of the last remaining stone, or 0 if there are no stones left.",
    constraints: "1 <= stones.length <= 30\n1 <= stones[i] <= 1000",
    starterCode: `class Solution {\n    public int lastStoneWeight(int[] stones) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "lastStoneWeight",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "2 7 4 1 8 1", expectedOutput: "1", hidden: false },
      { input: "1", expectedOutput: "1", hidden: false },
      { input: "2 2", expectedOutput: "0", hidden: false },
      { input: "3 7 2", expectedOutput: "2", hidden: true },
      { input: "10 4 2 10", expectedOutput: "2", hidden: true },
      { input: "1 3", expectedOutput: "2", hidden: true },
      { input: "9 3 5 7 3", expectedOutput: "1", hidden: true },
      { input: "8 8 8 8", expectedOutput: "0", hidden: true }
    ]
  },
  {
    id: 74,
    title: "Find Median from Data Stream",
    difficulty: "HARD",
    category: "HEAP",
    description: "The median is the middle value in an ordered integer list. Implement the MedianFinder class: MedianFinder() initializes the object, addNum(int num) adds the integer num from the data stream, and findMedian() returns the median of all elements so far. Input consists of space-separated operations: ADD x, FIND.",
    constraints: "-10^5 <= num <= 10^5\nThere will be at least one element in the data structure before calling findMedian.\nAt most 5 * 10^4 calls will be made to addNum and findMedian.",
    starterCode: `import java.util.*;\nclass MedianFinder {\n    public MedianFinder() {}\n    public void addNum(int num) {}\n    public double findMedian() { return 0.0; }\n}`,
    methodName: "simulateMedianFinder",
    archetype: "SIMULATE_MEDIAN_FINDER",
    testCases: [
      { input: "add 1, add 2, find, add 3, find", expectedOutput: "1.5 2.0", hidden: false },
      { input: "add 2, find", expectedOutput: "2.0", hidden: false },
      { input: "add 6, add 10, add 2, find", expectedOutput: "6.0", hidden: false },
      { input: "add -1, find, add -2, find, add -3, find", expectedOutput: "-1.0 -1.5 -2.0", hidden: true },
      { input: "add 5, add 15, add 1, add 3, find", expectedOutput: "4.0", hidden: true },
      { input: "add 1, add 2, add 3, add 4, add 5, find", expectedOutput: "3.0", hidden: true },
      { input: "add 0, add 0, find", expectedOutput: "0.0", hidden: true },
      { input: "add 100, find, add 200, find", expectedOutput: "100.0 150.0", hidden: true }
    ]
  },
  {
    id: 75,
    title: "Merge K Sorted Lists",
    difficulty: "HARD",
    category: "HEAP",
    description: "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
    constraints: "k == lists.length\n0 <= k <= 10^4\n0 <= lists[i].length <= 500\n-10^4 <= lists[i][j] <= 10^4\nlists[i] is sorted in ascending order.",
    starterCode: `/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        // Write your solution here\n        return null;\n    }\n}`,
    methodName: "mergeKLists",
    archetype: "MERGE_K_LISTS",
    testCases: [
      { input: "1 4 5\n1 3 4\n2 6", expectedOutput: "1 1 2 3 4 4 5 6", hidden: false },
      { input: "", expectedOutput: "", hidden: false },
      { input: "\n", expectedOutput: "", hidden: false },
      { input: "1\n0", expectedOutput: "0 1", hidden: true },
      { input: "-2 -1\n-3 0 1\n2", expectedOutput: "-3 -2 -1 0 1 2", hidden: true },
      { input: "1 3 5\n2 4 6", expectedOutput: "1 2 3 4 5 6", hidden: true },
      { input: "5 10 15", expectedOutput: "5 10 15", hidden: true },
      { input: "1 2\n1 2\n1 2", expectedOutput: "1 1 1 2 2 2", hidden: true }
    ]
  },
  {
    id: 76,
    title: "Task Scheduler",
    difficulty: "MEDIUM",
    category: "HEAP",
    description: "Given a characters array tasks, representing the tasks a CPU needs to do, where each letter represents a different task. Tasks could be done in any order. Each task is done in one unit of time. For each unit of time, the CPU could complete either one task or just be idle. However, there is a non-negative integer n that represents the cooldown period between two same tasks. Return the least number of units of times that the CPU will take to finish all the given tasks.",
    constraints: "1 <= tasks.length <= 10^4\ntasks[i] is upper-case English letter.\nThe integer n is in the range [0, 100].",
    starterCode: `class Solution {\n    public int leastInterval(char[] tasks, int n) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "leastInterval",
    archetype: "CHAR_ARRAY_AND_INT_TO_INT",
    testCases: [
      { input: "A A A B B B\n2", expectedOutput: "8", hidden: false },
      { input: "A A A B B B\n0", expectedOutput: "6", hidden: false },
      { input: "A A A A A A B C D E F G\n2", expectedOutput: "16", hidden: false },
      { input: "A B C D E\n2", expectedOutput: "5", hidden: true },
      { input: "A A B B\n2", expectedOutput: "5", hidden: true },
      { input: "A\n3", expectedOutput: "1", hidden: true },
      { input: "A A A B B B C C C D D E\n2", expectedOutput: "12", hidden: true },
      { input: "A B C A B C\n3", expectedOutput: "7", hidden: true }
    ]
  }
];
