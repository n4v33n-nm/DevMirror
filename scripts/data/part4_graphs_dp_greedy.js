// Problems 77 to 100: Graphs (77-83), Dynamic Programming (84-93), Greedy, Backtracking and Intervals (94-100)

module.exports = [
  {
    id: 77,
    title: "Number of Islands",
    difficulty: "MEDIUM",
    category: "GRAPH",
    description: "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.",
    constraints: "m == grid.length\nn == grid[i].length\n1 <= m, n <= 300\ngrid[i][j] is '0' or '1'.",
    starterCode: `class Solution {\n    public int numIslands(char[][] grid) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "numIslands",
    archetype: "GRID_CHAR_TO_INT",
    testCases: [
      { input: "4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0", expectedOutput: "1", hidden: false },
      { input: "4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1", expectedOutput: "3", hidden: false },
      { input: "1 1\n1", expectedOutput: "1", hidden: false },
      { input: "1 1\n0", expectedOutput: "0", hidden: true },
      { input: "3 3\n1 0 1\n0 1 0\n1 0 1", expectedOutput: "5", hidden: true },
      { input: "2 2\n1 1\n1 1", expectedOutput: "1", hidden: true },
      { input: "3 3\n1 1 1\n0 0 0\n1 1 1", expectedOutput: "2", hidden: true },
      { input: "1 4\n1 0 1 0", expectedOutput: "2", hidden: true }
    ]
  },
  {
    id: 78,
    title: "Clone Graph",
    difficulty: "MEDIUM",
    category: "GRAPH",
    description: "Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph. Each node in the graph contains a value (int) and a list (List[Node]) of its neighbors. Input is given as an adjacency list: node 1's neighbors, node 2's neighbors, etc. Output is the adjacency list of the cloned graph.",
    constraints: "The number of nodes in the graph is in the range [0, 100].\n1 <= Node.val <= 100\nNode.val is unique for each node.\nThere are no repeated edges and no self-loops in the graph.\nThe Graph is connected and all nodes can be visited starting from the given node.",
    starterCode: `import java.util.*;\n/*\n// Definition for a Node.\nclass Node {\n    public int val;\n    public List<Node> neighbors;\n    public Node() { val = 0; neighbors = new ArrayList<Node>(); }\n    public Node(int _val) { val = _val; neighbors = new ArrayList<Node>(); }\n    public Node(int _val, ArrayList<Node> _neighbors) { val = _val; neighbors = _neighbors; }\n}\n*/\nclass Solution {\n    public Node cloneGraph(Node node) {\n        // Write your solution here\n        return null;\n    }\n}`,
    methodName: "cloneGraph",
    archetype: "CLONE_GRAPH",
    testCases: [
      { input: "4\n2 4\n1 3\n2 4\n1 3", expectedOutput: "[[2,4],[1,3],[2,4],[1,3]]", hidden: false },
      { input: "1\n", expectedOutput: "[[]]", hidden: false },
      { input: "0", expectedOutput: "[]", hidden: false },
      { input: "2\n2\n1", expectedOutput: "[[2],[1]]", hidden: true },
      { input: "3\n2 3\n1 3\n1 2", expectedOutput: "[[2,3],[1,3],[1,2]]", hidden: true },
      { input: "4\n2\n1 3\n2 4\n3", expectedOutput: "[[2],[1,3],[2,4],[3]]", hidden: true },
      { input: "5\n2 5\n1 3\n2 4\n3 5\n1 4", expectedOutput: "[[2,5],[1,3],[2,4],[3,5],[1,4]]", hidden: true },
      { input: "3\n2\n1 3\n2", expectedOutput: "[[2],[1,3],[2]]", hidden: true }
    ]
  },
  {
    id: 79,
    title: "Course Schedule",
    difficulty: "MEDIUM",
    category: "GRAPH",
    description: "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return true if you can finish all courses. Otherwise, return false.",
    constraints: "1 <= numCourses <= 2000\n0 <= prerequisites.length <= 5000\nprerequisites[i].length == 2\n0 <= ai, bi < numCourses\nAll the pairs prerequisites[i] are unique.",
    starterCode: `class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "canFinish",
    archetype: "COURSE_SCHEDULE",
    testCases: [
      { input: "2\n1 0", expectedOutput: "True", hidden: false },
      { input: "2\n1 0\n0 1", expectedOutput: "False", hidden: false },
      { input: "3\n0 1\n1 2", expectedOutput: "True", hidden: false },
      { input: "1\n", expectedOutput: "True", hidden: true },
      { input: "3\n0 1\n1 2\n2 0", expectedOutput: "False", hidden: true },
      { input: "4\n1 0\n2 0\n3 1\n3 2", expectedOutput: "True", hidden: true },
      { input: "4\n2 0\n1 0\n3 1\n3 2\n1 3", expectedOutput: "False", hidden: true },
      { input: "5\n1 0\n2 1\n3 2\n4 3", expectedOutput: "True", hidden: true }
    ]
  },
  {
    id: 80,
    title: "Rotting Oranges",
    difficulty: "MEDIUM",
    category: "GRAPH",
    description: "You are given an m x n grid where each cell can have one of three values: 0 representing an empty cell, 1 representing a fresh orange, or 2 representing a rotten orange. Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.",
    constraints: "m == grid.length\nn == grid[i].length\n1 <= m, n <= 10\ngrid[i][j] is 0, 1, or 2.",
    starterCode: `class Solution {\n    public int orangesRotting(int[][] grid) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "orangesRotting",
    archetype: "GRID_INT_TO_INT",
    testCases: [
      { input: "3 3\n2 1 1\n1 1 0\n0 1 1", expectedOutput: "4", hidden: false },
      { input: "3 3\n2 1 1\n0 1 1\n1 0 1", expectedOutput: "-1", hidden: false },
      { input: "1 2\n0 2", expectedOutput: "0", hidden: false },
      { input: "1 1\n1", expectedOutput: "-1", hidden: true },
      { input: "1 1\n2", expectedOutput: "0", hidden: true },
      { input: "2 2\n2 1\n1 1", expectedOutput: "2", hidden: true },
      { input: "1 3\n2 1 1", expectedOutput: "2", hidden: true },
      { input: "2 3\n2 1 1\n1 1 2", expectedOutput: "2", hidden: true }
    ]
  },
  {
    id: 81,
    title: "Pacific Atlantic Water Flow",
    difficulty: "MEDIUM",
    category: "GRAPH",
    description: "There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean. The Pacific touches the island's left and top edges, and the Atlantic touches the island's right and bottom edges. Water can only flow from a cell to an adjacent cell with an equal or lower height. Return a list of grid coordinates [r, c] where water can flow to both oceans.",
    constraints: "m == heights.length\nn == heights[r].length\n1 <= m, n <= 200\n0 <= heights[r][c] <= 10^5",
    starterCode: `import java.util.*;\nclass Solution {\n    public List<List<Integer>> pacificAtlantic(int[][] heights) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}`,
    methodName: "pacificAtlantic",
    archetype: "PACIFIC_ATLANTIC",
    testCases: [
      { input: "5 5\n1 2 2 3 5\n3 2 3 4 4\n2 4 5 3 1\n6 7 1 4 5\n5 1 1 2 4", expectedOutput: "0 4\n1 3\n1 4\n2 2\n3 0\n3 1\n4 0", hidden: false },
      { input: "1 1\n1", expectedOutput: "0 0", hidden: false },
      { input: "2 2\n1 1\n1 1", expectedOutput: "0 0\n0 1\n1 0\n1 1", hidden: false },
      { input: "1 3\n1 2 3", expectedOutput: "0 2", hidden: true },
      { input: "3 1\n1\n2\n3", expectedOutput: "2 0", hidden: true },
      { input: "2 2\n2 1\n1 2", expectedOutput: "0 0\n0 1\n1 0\n1 1", hidden: true },
      { input: "3 3\n10 10 10\n10 1 10\n10 10 10", expectedOutput: "0 0\n0 1\n0 2\n1 0\n1 2\n2 0\n2 1\n2 2", hidden: true },
      { input: "2 3\n1 2 1\n3 2 3", expectedOutput: "0 1\n1 0\n1 1\n1 2", hidden: true }
    ]
  },
  {
    id: 82,
    title: "Graph Valid Tree",
    difficulty: "MEDIUM",
    category: "GRAPH",
    description: "Given n nodes labeled from 0 to n - 1 and a list of undirected edges (each edge is a pair of nodes), write a function to check whether these edges make up a valid tree.",
    constraints: "1 <= n <= 2000\n0 <= edges.length <= 5000\nedges[i].length == 2\n0 <= ai, bi < n\nai != bi\nThere are no self-loops or repeated edges.",
    starterCode: `class Solution {\n    public boolean validTree(int n, int[][] edges) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "validTree",
    archetype: "GRAPH_VALID_TREE",
    testCases: [
      { input: "5\n0 1\n0 2\n0 3\n1 4", expectedOutput: "True", hidden: false },
      { input: "5\n0 1\n1 2\n2 3\n1 3\n1 4", expectedOutput: "False", hidden: false },
      { input: "1\n", expectedOutput: "True", hidden: false },
      { input: "2\n", expectedOutput: "False", hidden: true },
      { input: "2\n0 1", expectedOutput: "True", hidden: true },
      { input: "4\n0 1\n2 3", expectedOutput: "False", hidden: true },
      { input: "3\n0 1\n1 2\n2 0", expectedOutput: "False", hidden: true },
      { input: "4\n0 1\n1 2\n2 3", expectedOutput: "True", hidden: true }
    ]
  },
  {
    id: 83,
    title: "Number of Connected Components",
    difficulty: "MEDIUM",
    category: "GRAPH",
    description: "You have a graph of n nodes. You are given an integer n and an array edges where edges[i] = [ai, bi] indicates that there is an edge between ai and bi in the graph. Return the number of connected components in the graph.",
    constraints: "1 <= n <= 2000\n0 <= edges.length <= 5000\nedges[i].length == 2\n0 <= ai, bi < n\nai != bi\nThere are no repeated edges.",
    starterCode: `class Solution {\n    public int countComponents(int n, int[][] edges) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "countComponents",
    archetype: "CONNECTED_COMPONENTS",
    testCases: [
      { input: "5\n0 1\n1 2\n3 4", expectedOutput: "2", hidden: false },
      { input: "5\n0 1\n1 2\n2 3\n3 4", expectedOutput: "1", hidden: false },
      { input: "5\n", expectedOutput: "5", hidden: false },
      { input: "1\n", expectedOutput: "1", hidden: true },
      { input: "4\n0 1\n2 3", expectedOutput: "2", hidden: true },
      { input: "4\n0 1\n1 2\n0 2", expectedOutput: "2", hidden: true },
      { input: "3\n0 1\n1 2\n0 2", expectedOutput: "1", hidden: true },
      { input: "6\n0 1\n1 2\n3 4\n4 5", expectedOutput: "2", hidden: true }
    ]
  },
  {
    id: 84,
    title: "Climbing Stairs",
    difficulty: "EASY",
    category: "DP",
    description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    constraints: "1 <= n <= 45",
    starterCode: `class Solution {\n    public int climbStairs(int n) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "climbStairs",
    archetype: "INT_TO_INT",
    testCases: [
      { input: "2", expectedOutput: "2", hidden: false },
      { input: "3", expectedOutput: "3", hidden: false },
      { input: "1", expectedOutput: "1", hidden: false },
      { input: "4", expectedOutput: "5", hidden: true },
      { input: "5", expectedOutput: "8", hidden: true },
      { input: "10", expectedOutput: "89", hidden: true },
      { input: "20", expectedOutput: "10946", hidden: true },
      { input: "35", expectedOutput: "14930352", hidden: true }
    ]
  },
  {
    id: 85,
    title: "House Robber",
    difficulty: "MEDIUM",
    category: "DP",
    description: "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Return the maximum amount of money you can rob tonight without alerting the police.",
    constraints: "1 <= nums.length <= 100\n0 <= nums[i] <= 400",
    starterCode: `class Solution {\n    public int rob(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "rob",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "1 2 3 1", expectedOutput: "4", hidden: false },
      { input: "2 7 9 3 1", expectedOutput: "12", hidden: false },
      { input: "2 1 1 2", expectedOutput: "4", hidden: false },
      { input: "0", expectedOutput: "0", hidden: true },
      { input: "1", expectedOutput: "1", hidden: true },
      { input: "5 3 4 11 2", expectedOutput: "16", hidden: true },
      { input: "10 2 3 15", expectedOutput: "25", hidden: true },
      { input: "100 1 1 100", expectedOutput: "200", hidden: true }
    ]
  },
  {
    id: 86,
    title: "House Robber II",
    difficulty: "MEDIUM",
    category: "DP",
    description: "You are a professional robber planning to rob houses along a street. All houses at this place are arranged in a circle. That means the first house is the neighbor of the last one. Meanwhile, adjacent houses have a security system connected. Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
    constraints: "1 <= nums.length <= 100\n0 <= nums[i] <= 1000",
    starterCode: `class Solution {\n    public int rob(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "robII",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "2 3 2", expectedOutput: "3", hidden: false },
      { input: "1 2 3 1", expectedOutput: "4", hidden: false },
      { input: "1 2 3", expectedOutput: "3", hidden: false },
      { input: "1", expectedOutput: "1", hidden: true },
      { input: "1 2", expectedOutput: "2", hidden: true },
      { input: "200 3 140 20 10", expectedOutput: "340", hidden: true },
      { input: "1 3 1 3 100", expectedOutput: "103", hidden: true },
      { input: "5 1 2 6", expectedOutput: "7", hidden: true }
    ]
  },
  {
    id: 87,
    title: "Coin Change",
    difficulty: "MEDIUM",
    category: "DP",
    description: "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.",
    constraints: "1 <= coins.length <= 12\n1 <= coins[i] <= 2^31 - 1\n0 <= amount <= 10^4",
    starterCode: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Write your solution here\n        return -1;\n    }\n}`,
    methodName: "coinChange",
    archetype: "ARRAY_AND_INT_TO_INT",
    testCases: [
      { input: "1 2 5\n11", expectedOutput: "3", hidden: false },
      { input: "2\n3", expectedOutput: "-1", hidden: false },
      { input: "1\n0", expectedOutput: "0", hidden: false },
      { input: "1\n1", expectedOutput: "1", hidden: true },
      { input: "1\n2", expectedOutput: "2", hidden: true },
      { input: "2 5 10 1\n27", expectedOutput: "4", hidden: true },
      { input: "186 419 83 408\n6249", expectedOutput: "20", hidden: true },
      { input: "3 7 405 436\n8839", expectedOutput: "25", hidden: true }
    ]
  },
  {
    id: 88,
    title: "Longest Increasing Subsequence",
    difficulty: "MEDIUM",
    category: "DP",
    description: "Given an integer array nums, return the length of the longest strictly increasing subsequence.",
    constraints: "1 <= nums.length <= 2500\n-10^4 <= nums[i] <= 10^4",
    starterCode: `class Solution {\n    public int lengthOfLIS(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "lengthOfLIS",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "10 9 2 5 3 7 101 18", expectedOutput: "4", hidden: false },
      { input: "0 1 0 3 2 3", expectedOutput: "4", hidden: false },
      { input: "7 7 7 7 7 7 7", expectedOutput: "1", hidden: false },
      { input: "1 3 6 7 9 4 10 5 6", expectedOutput: "6", hidden: true },
      { input: "4 10 4 3 8 9", expectedOutput: "3", hidden: true },
      { input: "1", expectedOutput: "1", hidden: true },
      { input: "1 2 3 4 5", expectedOutput: "5", hidden: true },
      { input: "5 4 3 2 1", expectedOutput: "1", hidden: true }
    ]
  },
  {
    id: 89,
    title: "Longest Common Subsequence",
    difficulty: "MEDIUM",
    category: "DP",
    description: "Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0. A subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.",
    constraints: "1 <= text1.length, text2.length <= 1000\ntext1 and text2 consist of only lowercase English characters.",
    starterCode: `class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "longestCommonSubsequence",
    archetype: "TWO_STRINGS_TO_INT",
    testCases: [
      { input: "abcde\nace", expectedOutput: "3", hidden: false },
      { input: "abc\nabc", expectedOutput: "3", hidden: false },
      { input: "abc\ndef", expectedOutput: "0", hidden: false },
      { input: "bsbininm\njmjkbkjkv", expectedOutput: "1", hidden: true },
      { input: "oxcp\npxocp", expectedOutput: "3", hidden: true },
      { input: "ezupkr\nubmkra", expectedOutput: "2", hidden: true },
      { input: "a\na", expectedOutput: "1", hidden: true },
      { input: "longest\nsubsequence", expectedOutput: "2", hidden: true }
    ]
  },
  {
    id: 90,
    title: "Word Break",
    difficulty: "MEDIUM",
    category: "DP",
    description: "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. Note that the same word in the dictionary may be reused multiple times in the segmentation.",
    constraints: "1 <= s.length <= 300\n1 <= wordDict.length <= 1000\n1 <= wordDict[i].length <= 20\ns and wordDict[i] consist of only lowercase English letters.\nAll the strings of wordDict are unique.",
    starterCode: `import java.util.*;\nclass Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "wordBreak",
    archetype: "STRING_AND_STR_ARRAY_TO_BOOL",
    testCases: [
      { input: "leetcode\nleet code", expectedOutput: "True", hidden: false },
      { input: "applepenapple\napple pen", expectedOutput: "True", hidden: false },
      { input: "catsandog\ncats dog sand and cat", expectedOutput: "False", hidden: false },
      { input: "a\na", expectedOutput: "True", hidden: true },
      { input: "a\nb", expectedOutput: "False", hidden: true },
      { input: "cars\ncar ca rs", expectedOutput: "True", hidden: true },
      { input: "cbca\nbc ca", expectedOutput: "False", hidden: true },
      { input: "bb\na b bbb", expectedOutput: "True", hidden: true }
    ]
  },
  {
    id: 91,
    title: "Unique Paths",
    difficulty: "MEDIUM",
    category: "DP",
    description: "There is a robot on an m x n grid. The robot is initially located at the top-left corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]). The robot can only move either down or right at any point in time. Given the two integers m and n, return the number of possible unique paths that the robot can take to reach the bottom-right corner.",
    constraints: "1 <= m, n <= 100",
    starterCode: `class Solution {\n    public int uniquePaths(int m, int n) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "uniquePaths",
    archetype: "TWO_INTS_TO_INT",
    testCases: [
      { input: "3 7", expectedOutput: "28", hidden: false },
      { input: "3 2", expectedOutput: "3", hidden: false },
      { input: "1 1", expectedOutput: "1", hidden: false },
      { input: "7 3", expectedOutput: "28", hidden: true },
      { input: "3 3", expectedOutput: "6", hidden: true },
      { input: "1 10", expectedOutput: "1", hidden: true },
      { input: "10 1", expectedOutput: "1", hidden: true },
      { input: "10 10", expectedOutput: "48620", hidden: true }
    ]
  },
  {
    id: 92,
    title: "Decode Ways",
    difficulty: "MEDIUM",
    category: "DP",
    description: "A message containing letters from A-Z can be encoded into numbers using the mapping: 'A' -> \"1\", 'B' -> \"2\", ..., 'Z' -> \"26\". To decode an encoded message, all the digits must be grouped then mapped back into letters. Given a string s containing only digits, return the number of ways to decode it.",
    constraints: "1 <= s.length <= 100\ns contains only digits and may contain leading zero(s).",
    starterCode: `class Solution {\n    public int numDecodings(String s) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "numDecodings",
    archetype: "STRING_TO_INT",
    testCases: [
      { input: "12", expectedOutput: "2", hidden: false },
      { input: "226", expectedOutput: "3", hidden: false },
      { input: "06", expectedOutput: "0", hidden: false },
      { input: "0", expectedOutput: "0", hidden: true },
      { input: "10", expectedOutput: "1", hidden: true },
      { input: "27", expectedOutput: "1", hidden: true },
      { input: "11106", expectedOutput: "2", hidden: true },
      { input: "2101", expectedOutput: "1", hidden: true }
    ]
  },
  {
    id: 93,
    title: "Partition Equal Subset Sum",
    difficulty: "MEDIUM",
    category: "DP",
    description: "Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or false otherwise.",
    constraints: "1 <= nums.length <= 200\n1 <= nums[i] <= 100",
    starterCode: `class Solution {\n    public boolean canPartition(int[] nums) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "canPartition",
    archetype: "ARRAY_TO_BOOL",
    testCases: [
      { input: "1 5 11 5", expectedOutput: "True", hidden: false },
      { input: "1 2 3 5", expectedOutput: "False", hidden: false },
      { input: "1 1", expectedOutput: "True", hidden: false },
      { input: "2 2 3 5", expectedOutput: "False", hidden: true },
      { input: "1 2 5", expectedOutput: "False", hidden: true },
      { input: "1 3 4 4", expectedOutput: "True", hidden: true },
      { input: "2 2 2 2", expectedOutput: "True", hidden: true },
      { input: "100", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 94,
    title: "Jump Game",
    difficulty: "MEDIUM",
    category: "GREEDY",
    description: "You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.",
    constraints: "1 <= nums.length <= 10^4\n0 <= nums[i] <= 10^5",
    starterCode: `class Solution {\n    public boolean canJump(int[] nums) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "canJump",
    archetype: "ARRAY_TO_BOOL",
    testCases: [
      { input: "2 3 1 1 4", expectedOutput: "True", hidden: false },
      { input: "3 2 1 0 4", expectedOutput: "False", hidden: false },
      { input: "0", expectedOutput: "True", hidden: false },
      { input: "2 0", expectedOutput: "True", hidden: true },
      { input: "2 5 0 0", expectedOutput: "True", hidden: true },
      { input: "1 0 1 0", expectedOutput: "False", hidden: true },
      { input: "1 1 1 1", expectedOutput: "True", hidden: true },
      { input: "0 2 3", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 95,
    title: "Jump Game II",
    difficulty: "MEDIUM",
    category: "GREEDY",
    description: "You are given a 0-indexed array of integers nums of length n. You are initially positioned at nums[0]. Each element nums[i] represents the maximum length of a forward jump from index i. Return the minimum number of jumps to reach nums[n - 1].",
    constraints: "1 <= nums.length <= 10^4\n0 <= nums[i] <= 1000\nIt's guaranteed that you can reach nums[n - 1].",
    starterCode: `class Solution {\n    public int jump(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "jump",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "2 3 1 1 4", expectedOutput: "2", hidden: false },
      { input: "2 3 0 1 4", expectedOutput: "2", hidden: false },
      { input: "0", expectedOutput: "0", hidden: false },
      { input: "1 2", expectedOutput: "1", hidden: true },
      { input: "1 1 1 1", expectedOutput: "3", hidden: true },
      { input: "1 2 1 1 1", expectedOutput: "3", hidden: true },
      { input: "10 9 8 7 6 5 4 3 2 1 1 0", expectedOutput: "2", hidden: true },
      { input: "7 0 9 6 9 6 1 7 9 0 1 2 9 0 3", expectedOutput: "2", hidden: true }
    ]
  },
  {
    id: 96,
    title: "Merge Intervals",
    difficulty: "MEDIUM",
    category: "GREEDY",
    description: "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input. Each interval is printed on a separate line as start end.",
    constraints: "1 <= intervals.length <= 10^4\nintervals[i].length == 2\n0 <= starti <= endi <= 10^4",
    starterCode: `class Solution {\n    public int[][] merge(int[][] intervals) {\n        // Write your solution here\n        return new int[][]{};\n    }\n}`,
    methodName: "mergeIntervals",
    archetype: "MERGE_INTERVALS",
    testCases: [
      { input: "1 3\n2 6\n8 10\n15 18", expectedOutput: "1 6\n8 10\n15 18", hidden: false },
      { input: "1 4\n4 5", expectedOutput: "1 5", hidden: false },
      { input: "1 4\n0 4", expectedOutput: "0 4", hidden: false },
      { input: "1 4\n2 3", expectedOutput: "1 4", hidden: true },
      { input: "1 4\n0 2\n3 5", expectedOutput: "0 5", hidden: true },
      { input: "2 3\n4 5\n6 7\n8 9\n1 10", expectedOutput: "1 10", hidden: true },
      { input: "1 4\n0 0", expectedOutput: "0 0\n1 4", hidden: true },
      { input: "2 3\n2 2\n3 3\n1 3\n5 7\n2 2\n4 6", expectedOutput: "1 3\n4 7", hidden: true }
    ]
  },
  {
    id: 97,
    title: "Insert Interval",
    difficulty: "MEDIUM",
    category: "GREEDY",
    description: "You are given an array of non-overlapping intervals intervals where intervals[i] = [starti, endi] sorted in ascending order by starti. You are also given an interval newInterval = [start, end] that represents the start and end of another interval. Insert newInterval into intervals such that intervals is still sorted in ascending order and intervals still does not have any overlapping intervals. Return intervals after the insertion.",
    constraints: "0 <= intervals.length <= 10^4\nintervals[i].length == 2\n0 <= starti <= endi <= 10^5\nintervals is sorted by starti in ascending order.\nnewInterval.length == 2\n0 <= start <= end <= 10^5",
    starterCode: `class Solution {\n    public int[][] insert(int[][] intervals, int[] newInterval) {\n        // Write your solution here\n        return new int[][]{};\n    }\n}`,
    methodName: "insertInterval",
    archetype: "INSERT_INTERVAL",
    testCases: [
      { input: "1 3\n6 9\n---\n2 5", expectedOutput: "1 5\n6 9", hidden: false },
      { input: "1 2\n3 5\n6 7\n8 10\n12 16\n---\n4 8", expectedOutput: "1 2\n3 10\n12 16", hidden: false },
      { input: "---\n5 7", expectedOutput: "5 7", hidden: false },
      { input: "1 5\n---\n2 3", expectedOutput: "1 5", hidden: true },
      { input: "1 5\n---\n2 7", expectedOutput: "1 7", hidden: true },
      { input: "1 5\n---\n6 8", expectedOutput: "1 5\n6 8", hidden: true },
      { input: "1 5\n---\n0 0", expectedOutput: "0 0\n1 5", hidden: true },
      { input: "3 5\n12 15\n---\n6 6", expectedOutput: "3 5\n6 6\n12 15", hidden: true }
    ]
  },
  {
    id: 98,
    title: "Subsets",
    difficulty: "MEDIUM",
    category: "BACKTRACKING",
    description: "Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order. Each subset is printed as space-separated integers on a separate line.",
    constraints: "1 <= nums.length <= 10\n-10 <= nums[i] <= 10\nAll the numbers of nums are unique.",
    starterCode: `import java.util.*;\nclass Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}`,
    methodName: "subsets",
    archetype: "SUBSETS",
    testCases: [
      { input: "1 2 3", expectedOutput: "\n1\n2\n1 2\n3\n1 3\n2 3\n1 2 3", hidden: false },
      { input: "0", expectedOutput: "\n0", hidden: false },
      { input: "1 2", expectedOutput: "\n1\n2\n1 2", hidden: false },
      { input: "9", expectedOutput: "\n9", hidden: true },
      { input: "4 1 0", expectedOutput: "\n4\n1\n4 1\n0\n4 0\n1 0\n4 1 0", hidden: true },
      { input: "-1 1", expectedOutput: "\n-1\n1\n-1 1", hidden: true },
      { input: "1 2 3 4", expectedOutput: "\n1\n2\n1 2\n3\n1 3\n2 3\n1 2 3\n4\n1 4\n2 4\n1 2 4\n3 4\n1 3 4\n2 3 4\n1 2 3 4", hidden: true },
      { input: "5 6", expectedOutput: "\n5\n6\n5 6", hidden: true }
    ]
  },
  {
    id: 99,
    title: "Combination Sum",
    difficulty: "MEDIUM",
    category: "BACKTRACKING",
    description: "Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order. The same number may be chosen from candidates an unlimited number of times.",
    constraints: "1 <= candidates.length <= 30\n2 <= candidates[i] <= 40\nAll elements of candidates are distinct.\n1 <= target <= 40",
    starterCode: `import java.util.*;\nclass Solution {\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}`,
    methodName: "combinationSum",
    archetype: "COMBINATION_SUM",
    testCases: [
      { input: "2 3 6 7\n7", expectedOutput: "2 2 3\n7", hidden: false },
      { input: "2 3 5\n8", expectedOutput: "2 2 2 2\n2 3 3\n3 5", hidden: false },
      { input: "2\n1", expectedOutput: "", hidden: false },
      { input: "1\n3", expectedOutput: "1 1 1", hidden: true },
      { input: "2 4\n6", expectedOutput: "2 2 2\n2 4", hidden: true },
      { input: "3 5\n11", expectedOutput: "3 3 5", hidden: true },
      { input: "7 3 2\n18", expectedOutput: "2 2 2 2 2 2 2 2 2\n2 2 2 2 2 2 3 3\n2 2 2 2 3 7\n2 2 2 3 3 3 3\n2 2 7 7\n2 3 3 3 7\n3 3 3 3 3 3\n7 7 2 2", hidden: true },
      { input: "8 7 4 3\n11", expectedOutput: "3 4 4\n3 8\n4 7", hidden: true }
    ]
  },
  {
    id: 100,
    title: "Word Search",
    difficulty: "MEDIUM",
    category: "BACKTRACKING",
    description: "Given an m x n grid of characters board and a string word, return true if word exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.",
    constraints: "m == board.length\nn = board[i].length\n1 <= m, n <= 6\n1 <= word.length <= 15\nboard and word consist of only lowercase and uppercase English letters.",
    starterCode: `class Solution {\n    public boolean exist(char[][] board, String word) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "wordSearch",
    archetype: "WORD_SEARCH",
    testCases: [
      { input: "3 4\nA B C E\nS F C S\nA D E E\nABCCED", expectedOutput: "True", hidden: false },
      { input: "3 4\nA B C E\nS F C S\nA D E E\nSEE", expectedOutput: "True", hidden: false },
      { input: "3 4\nA B C E\nS F C S\nA D E E\nABCB", expectedOutput: "False", hidden: false },
      { input: "1 1\na\na", expectedOutput: "True", hidden: true },
      { input: "1 1\na\nb", expectedOutput: "False", hidden: true },
      { input: "2 2\nA B\nC D\nACDB", expectedOutput: "True", hidden: true },
      { input: "2 2\nA B\nC D\nABCD", expectedOutput: "False", hidden: true },
      { input: "3 4\nA B C E\nS F E S\nA D E E\nABCESEEEFS", expectedOutput: "True", hidden: true }
    ]
  }
];
