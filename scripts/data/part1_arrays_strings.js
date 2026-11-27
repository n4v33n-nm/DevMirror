// Problems 1 to 25: Arrays and Hashing (1-15), Strings (16-25)

module.exports = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "EASY",
    category: "ARRAY",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
    constraints: "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nOnly one valid answer exists.",
    starterCode: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{};\n    }\n}`,
    methodName: "twoSum",
    archetype: "ARRAY_AND_INT_TO_ARRAY",
    testCases: [
      { input: "2 7 11 15\n9", expectedOutput: "0 1", hidden: false },
      { input: "3 2 4\n6", expectedOutput: "1 2", hidden: false },
      { input: "3 3\n6", expectedOutput: "0 1", hidden: false },
      { input: "1 5 8 10 14\n19", expectedOutput: "1 4", hidden: true },
      { input: "-3 4 3 90\n0", expectedOutput: "0 2", hidden: true },
      { input: "10 20 30 40 50 60\n110", expectedOutput: "4 5", hidden: true },
      { input: "5 15 25 35 45 55\n80", expectedOutput: "2 5", hidden: true },
      { input: "100 200 500 800\n1000", expectedOutput: "1 3", hidden: true }
    ]
  },
  {
    id: 2,
    title: "Contains Duplicate",
    difficulty: "EASY",
    category: "ARRAY",
    description: "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    constraints: "1 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9",
    starterCode: `class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "containsDuplicate",
    archetype: "ARRAY_TO_BOOL",
    testCases: [
      { input: "1 2 3 1", expectedOutput: "True", hidden: false },
      { input: "1 2 3 4", expectedOutput: "False", hidden: false },
      { input: "1 1 1 3 3 4 3 2 4 2", expectedOutput: "True", hidden: false },
      { input: "42", expectedOutput: "False", hidden: true },
      { input: "10 20 30 40 50 10", expectedOutput: "True", hidden: true },
      { input: "-1 -2 -3 -4 -1", expectedOutput: "True", hidden: true },
      { input: "0 1 2 3 4 5 6 7 8 9", expectedOutput: "False", hidden: true },
      { input: "100 200 300 400 500", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 3,
    title: "Valid Anagram",
    difficulty: "EASY",
    category: "HASHING",
    description: "Given two strings s and t, return true if t is an anagram of s, and false otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.",
    constraints: "1 <= s.length, t.length <= 5 * 10^4\ns and t consist of lowercase English letters.",
    starterCode: `class Solution {\n    public boolean isAnagram(String s, String t) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "isAnagram",
    archetype: "TWO_STRINGS_TO_BOOL",
    testCases: [
      { input: "anagram\nnagaram", expectedOutput: "True", hidden: false },
      { input: "rat\ncar", expectedOutput: "False", hidden: false },
      { input: "listen\nsilent", expectedOutput: "True", hidden: false },
      { input: "a\na", expectedOutput: "True", hidden: true },
      { input: "ab\na", expectedOutput: "False", hidden: true },
      { input: "aacc\nccac", expectedOutput: "False", hidden: true },
      { input: "racecar\ncarrace", expectedOutput: "True", hidden: true },
      { input: "hello\nbello", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 4,
    title: "Group Anagrams",
    difficulty: "MEDIUM",
    category: "HASHING",
    description: "Given an array of strings strs, group the anagrams together. You can return the answer in any order. The output groups are represented as space-separated anagram groups.",
    constraints: "1 <= strs.length <= 10^4\n0 <= strs[i].length <= 100\nstrs[i] consists of lowercase English letters.",
    starterCode: `import java.util.*;\nclass Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}`,
    methodName: "groupAnagrams",
    archetype: "GROUP_ANAGRAMS",
    testCases: [
      { input: "eat tea tan ate nat bat", expectedOutput: "bat\neat tea ate\ntan nat", hidden: false },
      { input: "a", expectedOutput: "a", hidden: false },
      { input: "stop pots tops", expectedOutput: "stop pots tops", hidden: false },
      { input: "ab ba abc cba bca", expectedOutput: "ab ba\nabc cba bca", hidden: true },
      { input: "listen silent enlist google", expectedOutput: "google\nlisten silent enlist", hidden: true },
      { input: "cat dog tac god act", expectedOutput: "cat tac act\ndog god", hidden: true },
      { input: "xyz zyx yxz", expectedOutput: "xyz zyx yxz", hidden: true },
      { input: "hello world", expectedOutput: "hello\nworld", hidden: true }
    ]
  },
  {
    id: 5,
    title: "Top K Frequent Elements",
    difficulty: "MEDIUM",
    category: "HASHING",
    description: "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order. The output elements should be space-separated.",
    constraints: "1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4\nk is in the range [1, the number of unique elements in the array].\nIt is guaranteed that the answer is unique.",
    starterCode: `class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        // Write your solution here\n        return new int[]{};\n    }\n}`,
    methodName: "topKFrequent",
    archetype: "ARRAY_AND_INT_TO_SORTED_ARRAY",
    testCases: [
      { input: "1 1 1 2 2 3\n2", expectedOutput: "1 2", hidden: false },
      { input: "1\n1", expectedOutput: "1", hidden: false },
      { input: "4 4 4 6 6 7 8 8 8 8\n2", expectedOutput: "8 4", hidden: false },
      { input: "1 2 2 3 3 3\n1", expectedOutput: "3", hidden: true },
      { input: "5 5 5 5 1 2 3\n1", expectedOutput: "5", hidden: true },
      { input: "1 1 2 2 3 3 4 4 4\n1", expectedOutput: "4", hidden: true },
      { input: "-1 -1 2 2 2\n1", expectedOutput: "2", hidden: true },
      { input: "10 20 10 20 30 10\n2", expectedOutput: "10 20", hidden: true }
    ]
  },
  {
    id: 6,
    title: "Product of Array Except Self",
    difficulty: "MEDIUM",
    category: "ARRAY",
    description: "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i]. The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operation.",
    constraints: "2 <= nums.length <= 10^5\n-30 <= nums[i] <= 30",
    starterCode: `class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        // Write your solution here\n        return new int[]{};\n    }\n}`,
    methodName: "productExceptSelf",
    archetype: "ARRAY_TO_ARRAY",
    testCases: [
      { input: "1 2 3 4", expectedOutput: "24 12 8 6", hidden: false },
      { input: "-1 1 0 -3 3", expectedOutput: "0 0 9 0 0", hidden: false },
      { input: "2 3 4 5", expectedOutput: "60 40 30 24", hidden: false },
      { input: "1 1 1 1", expectedOutput: "1 1 1 1", hidden: true },
      { input: "5 2", expectedOutput: "2 5", hidden: true },
      { input: "0 0", expectedOutput: "0 0", hidden: true },
      { input: "1 0 3 4", expectedOutput: "0 12 0 0", hidden: true },
      { input: "-2 -3 -4", expectedOutput: "12 8 6", hidden: true }
    ]
  },
  {
    id: 7,
    title: "Maximum Subarray",
    difficulty: "MEDIUM",
    category: "ARRAY",
    description: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
    constraints: "1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4",
    starterCode: `class Solution {\n    public int maxSubArray(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "maxSubArray",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "-2 1 -3 4 -1 2 1 -5 4", expectedOutput: "6", hidden: false },
      { input: "1", expectedOutput: "1", hidden: false },
      { input: "5 4 -1 7 8", expectedOutput: "23", hidden: false },
      { input: "-1", expectedOutput: "-1", hidden: true },
      { input: "-5 -2 -8 -1 -4", expectedOutput: "-1", hidden: true },
      { input: "1 2 3 4 5", expectedOutput: "15", hidden: true },
      { input: "-2 -1", expectedOutput: "-1", hidden: true },
      { input: "10 -5 10 -5 10", expectedOutput: "20", hidden: true }
    ]
  },
  {
    id: 8,
    title: "Maximum Product Subarray",
    difficulty: "MEDIUM",
    category: "ARRAY",
    description: "Given an integer array nums, find a subarray that has the largest product, and return the product.",
    constraints: "1 <= nums.length <= 2 * 10^4\n-10 <= nums[i] <= 10",
    starterCode: `class Solution {\n    public int maxProduct(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "maxProduct",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "2 3 -2 4", expectedOutput: "6", hidden: false },
      { input: "-2 0 -1", expectedOutput: "0", hidden: false },
      { input: "-2 3 -4", expectedOutput: "24", hidden: false },
      { input: "-2", expectedOutput: "-2", hidden: true },
      { input: "0 2", expectedOutput: "2", hidden: true },
      { input: "-1 -2 -3 -4", expectedOutput: "24", hidden: true },
      { input: "2 -5 -2 -4 3", expectedOutput: "24", hidden: true },
      { input: "-3 0 1 -2", expectedOutput: "1", hidden: true }
    ]
  },
  {
    id: 9,
    title: "Find the Duplicate Number",
    difficulty: "MEDIUM",
    category: "ARRAY",
    description: "Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive. There is only one repeated number in nums, return this repeated number. You must solve the problem without modifying the array nums and using only constant extra space.",
    constraints: "1 <= n <= 10^5\nnums.length == n + 1\n1 <= nums[i] <= n\nAll integers in nums appear only once except for precisely one integer which appears two or more times.",
    starterCode: `class Solution {\n    public int findDuplicate(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "findDuplicate",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "1 3 4 2 2", expectedOutput: "2", hidden: false },
      { input: "3 1 3 4 2", expectedOutput: "3", hidden: false },
      { input: "3 3 3 3 3", expectedOutput: "3", hidden: false },
      { input: "1 1", expectedOutput: "1", hidden: true },
      { input: "2 5 9 6 9 3 8 9 7 1", expectedOutput: "9", hidden: true },
      { input: "1 2 3 4 4", expectedOutput: "4", hidden: true },
      { input: "4 3 1 4 2", expectedOutput: "4", hidden: true },
      { input: "1 4 6 6 6 2 3", expectedOutput: "6", hidden: true }
    ]
  },
  {
    id: 10,
    title: "Missing Number",
    difficulty: "EASY",
    category: "ARRAY",
    description: "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.",
    constraints: "n == nums.length\n1 <= n <= 10^4\n0 <= nums[i] <= n\nAll numbers of nums are unique.",
    starterCode: `class Solution {\n    public int missingNumber(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "missingNumber",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "3 0 1", expectedOutput: "2", hidden: false },
      { input: "0 1", expectedOutput: "2", hidden: false },
      { input: "9 6 4 2 3 5 7 0 1", expectedOutput: "8", hidden: false },
      { input: "0", expectedOutput: "1", hidden: true },
      { input: "1", expectedOutput: "0", hidden: true },
      { input: "1 2 3", expectedOutput: "0", hidden: true },
      { input: "0 2 3", expectedOutput: "1", hidden: true },
      { input: "0 1 2 4 5", expectedOutput: "3", hidden: true }
    ]
  },
  {
    id: 11,
    title: "Majority Element",
    difficulty: "EASY",
    category: "ARRAY",
    description: "Given an array nums of size n, return the majority element. The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.",
    constraints: "n == nums.length\n1 <= n <= 5 * 10^4\n-10^9 <= nums[i] <= 10^9",
    starterCode: `class Solution {\n    public int majorityElement(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "majorityElement",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "3 2 3", expectedOutput: "3", hidden: false },
      { input: "2 2 1 1 1 2 2", expectedOutput: "2", hidden: false },
      { input: "1", expectedOutput: "1", hidden: false },
      { input: "6 5 5", expectedOutput: "5", hidden: true },
      { input: "1 1 1 2 3 1 1", expectedOutput: "1", hidden: true },
      { input: "-1 -1 2", expectedOutput: "-1", hidden: true },
      { input: "7 7 7 8 8 7 7", expectedOutput: "7", hidden: true },
      { input: "100 100 200", expectedOutput: "100", hidden: true }
    ]
  },
  {
    id: 12,
    title: "Longest Consecutive Sequence",
    difficulty: "MEDIUM",
    category: "HASHING",
    description: "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time.",
    constraints: "0 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9",
    starterCode: `class Solution {\n    public int longestConsecutive(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "longestConsecutive",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "100 4 200 1 3 2", expectedOutput: "4", hidden: false },
      { input: "0 3 7 2 5 8 4 6 0 1", expectedOutput: "9", hidden: false },
      { input: "", expectedOutput: "0", hidden: false },
      { input: "9 1 4 7 3 -1 0 5 8 -1 6", expectedOutput: "7", hidden: true },
      { input: "1 2 0 1", expectedOutput: "3", hidden: true },
      { input: "5", expectedOutput: "1", hidden: true },
      { input: "10 20 30", expectedOutput: "1", hidden: true },
      { input: "-2 -1 0 1 2", expectedOutput: "5", hidden: true }
    ]
  },
  {
    id: 13,
    title: "Move Zeroes",
    difficulty: "EASY",
    category: "ARRAY",
    description: "Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array.",
    constraints: "1 <= nums.length <= 10^4\n-2^31 <= nums[i] <= 2^31 - 1",
    starterCode: `class Solution {\n    public void moveZeroes(int[] nums) {\n        // Write your solution here\n    }\n}`,
    methodName: "moveZeroes",
    archetype: "ARRAY_IN_PLACE",
    testCases: [
      { input: "0 1 0 3 12", expectedOutput: "1 3 12 0 0", hidden: false },
      { input: "0", expectedOutput: "0", hidden: false },
      { input: "1 2 3", expectedOutput: "1 2 3", hidden: false },
      { input: "0 0 1", expectedOutput: "1 0 0", hidden: true },
      { input: "2 1", expectedOutput: "2 1", hidden: true },
      { input: "0 0 0 0", expectedOutput: "0 0 0 0", hidden: true },
      { input: "4 0 5 0 6", expectedOutput: "4 5 6 0 0", hidden: true },
      { input: "0 1 0", expectedOutput: "1 0 0", hidden: true }
    ]
  },
  {
    id: 14,
    title: "Merge Sorted Array",
    difficulty: "EASY",
    category: "ARRAY",
    description: "You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively. Merge nums1 and nums2 into a single array sorted in non-decreasing order.",
    constraints: "nums1.length == m + n\nnums2.length == n\n0 <= m, n <= 200\n1 <= m + n <= 200\n-10^9 <= nums1[i], nums2[j] <= 10^9",
    starterCode: `class Solution {\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        // Write your solution here\n    }\n}`,
    methodName: "mergeSortedArray",
    archetype: "MERGE_SORTED_ARRAY",
    testCases: [
      { input: "1 2 3 0 0 0\n3\n2 5 6\n3", expectedOutput: "1 2 2 3 5 6", hidden: false },
      { input: "1\n1\n\n0", expectedOutput: "1", hidden: false },
      { input: "0\n0\n1\n1", expectedOutput: "1", hidden: false },
      { input: "4 5 6 0 0 0\n3\n1 2 3\n3", expectedOutput: "1 2 3 4 5 6", hidden: true },
      { input: "2 0\n1\n1\n1", expectedOutput: "1 2", hidden: true },
      { input: "-1 0 0 3 3 3 0 0 0\n6\n1 2 2\n3", expectedOutput: "-1 0 0 1 2 2 3 3 3", hidden: true },
      { input: "1 3 5 0 0 0\n3\n2 4 6\n3", expectedOutput: "1 2 3 4 5 6", hidden: true },
      { input: "0 0\n0\n1 2\n2", expectedOutput: "1 2", hidden: true }
    ]
  },
  {
    id: 15,
    title: "Best Time to Buy and Sell Stock",
    difficulty: "EASY",
    category: "ARRAY",
    description: "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
    constraints: "1 <= prices.length <= 10^5\n0 <= prices[i] <= 10^4",
    starterCode: `class Solution {\n    public int maxProfit(int[] prices) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "maxProfit",
    archetype: "ARRAY_TO_INT",
    testCases: [
      { input: "7 1 5 3 6 4", expectedOutput: "5", hidden: false },
      { input: "7 6 4 3 1", expectedOutput: "0", hidden: false },
      { input: "2 4 1", expectedOutput: "2", hidden: false },
      { input: "1 2", expectedOutput: "1", hidden: true },
      { input: "3 2 6 5 0 3", expectedOutput: "4", hidden: true },
      { input: "1 2 3 4 5", expectedOutput: "4", hidden: true },
      { input: "5 4 3 2 1", expectedOutput: "0", hidden: true },
      { input: "2 1 2 1 0 1 2", expectedOutput: "2", hidden: true }
    ]
  },
  {
    id: 16,
    title: "Reverse String",
    difficulty: "EASY",
    category: "STRING",
    description: "Write a function that reverses a string. The input string is given as an array of characters s. You must do this by modifying the input array in-place with O(1) extra memory.",
    constraints: "1 <= s.length <= 10^5\ns[i] is a printable ascii character.",
    starterCode: `class Solution {\n    public void reverseString(char[] s) {\n        // Write your solution here\n    }\n}`,
    methodName: "reverseString",
    archetype: "STRING_REVERSE",
    testCases: [
      { input: "hello", expectedOutput: "olleh", hidden: false },
      { input: "Hannah", expectedOutput: "hannaH", hidden: false },
      { input: "a", expectedOutput: "a", hidden: false },
      { input: "racecar", expectedOutput: "racecar", hidden: true },
      { input: "devmirror", expectedOutput: "rorrimved", hidden: true },
      { input: "ab", expectedOutput: "ba", hidden: true },
      { input: "12345", expectedOutput: "54321", hidden: true },
      { input: "OpenAI", expectedOutput: "IAnepO", hidden: true }
    ]
  },
  {
    id: 17,
    title: "Reverse Words in a String",
    difficulty: "MEDIUM",
    category: "STRING",
    description: "Given an input string s, reverse the order of the words. A word is defined as a sequence of non-space characters. The words in s will be separated by at least one space. Return a string of the words in reverse order concatenated by a single space.",
    constraints: "1 <= s.length <= 10^4\ns contains English letters (upper-case and lower-case), digits, and spaces ' '.\nThere is at least one word in s.",
    starterCode: `class Solution {\n    public String reverseWords(String s) {\n        // Write your solution here\n        return \"\";\n    }\n}`,
    methodName: "reverseWords",
    archetype: "STRING_TO_STRING",
    testCases: [
      { input: "the sky is blue", expectedOutput: "blue is sky the", hidden: false },
      { input: "  hello world  ", expectedOutput: "world hello", hidden: false },
      { input: "a good   example", expectedOutput: "example good a", hidden: false },
      { input: "Alice", expectedOutput: "Alice", hidden: true },
      { input: "  Bob    Loves  Alice   ", expectedOutput: "Alice Loves Bob", hidden: true },
      { input: "1 2 3 4", expectedOutput: "4 3 2 1", hidden: true },
      { input: "word", expectedOutput: "word", hidden: true },
      { input: "   leading and trailing   ", expectedOutput: "trailing and leading", hidden: true }
    ]
  },
  {
    id: 18,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "MEDIUM",
    category: "STRING",
    description: "Given a string s, find the length of the longest substring without repeating characters.",
    constraints: "0 <= s.length <= 5 * 10^4\ns consists of English letters, digits, symbols and spaces.",
    starterCode: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "lengthOfLongestSubstring",
    archetype: "STRING_TO_INT",
    testCases: [
      { input: "abcabcbb", expectedOutput: "3", hidden: false },
      { input: "bbbbb", expectedOutput: "1", hidden: false },
      { input: "pwwkew", expectedOutput: "3", hidden: false },
      { input: "", expectedOutput: "0", hidden: true },
      { input: "abcdef", expectedOutput: "6", hidden: true },
      { input: "a b!a b!", expectedOutput: "4", hidden: true },
      { input: "dvdf", expectedOutput: "3", hidden: true },
      { input: "tmmzuxt", expectedOutput: "5", hidden: true }
    ]
  },
  {
    id: 19,
    title: "Valid Palindrome",
    difficulty: "EASY",
    category: "STRING",
    description: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string s, return true if it is a palindrome, or false otherwise.",
    constraints: "1 <= s.length <= 2 * 10^5\ns consists only of printable ASCII characters.",
    starterCode: `class Solution {\n    public boolean isPalindrome(String s) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "isPalindrome",
    archetype: "STRING_TO_BOOL",
    testCases: [
      { input: "A man, a plan, a canal: Panama", expectedOutput: "True", hidden: false },
      { input: "race a car", expectedOutput: "False", hidden: false },
      { input: " ", expectedOutput: "True", hidden: false },
      { input: "0P", expectedOutput: "False", hidden: true },
      { input: "ab_a", expectedOutput: "True", hidden: true },
      { input: "Was it a car or a cat I saw?", expectedOutput: "True", hidden: true },
      { input: "Madam, in Eden, I'm Adam.", expectedOutput: "True", hidden: true },
      { input: "hello", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 20,
    title: "Longest Palindromic Substring",
    difficulty: "MEDIUM",
    category: "STRING",
    description: "Given a string s, return the longest palindromic substring in s.",
    constraints: "1 <= s.length <= 1000\ns consist of only digits and English letters.",
    starterCode: `class Solution {\n    public String longestPalindrome(String s) {\n        // Write your solution here\n        return \"\";\n    }\n}`,
    methodName: "longestPalindrome",
    archetype: "STRING_TO_STRING",
    testCases: [
      { input: "babad", expectedOutput: "bab", hidden: false },
      { input: "cbbd", expectedOutput: "bb", hidden: false },
      { input: "a", expectedOutput: "a", hidden: false },
      { input: "ac", expectedOutput: "a", hidden: true },
      { input: "racecar", expectedOutput: "racecar", hidden: true },
      { input: "noon", expectedOutput: "noon", hidden: true },
      { input: "abbcccbbbaf", expectedOutput: "bbcccbb", hidden: true },
      { input: "aaaa", expectedOutput: "aaaa", hidden: true }
    ]
  },
  {
    id: 21,
    title: "Palindrome Number",
    difficulty: "EASY",
    category: "STRING",
    description: "Given an integer x, return true if x is a palindrome, and false otherwise. An integer is a palindrome when it reads the same forward and backward.",
    constraints: "-2^31 <= x <= 2^31 - 1",
    starterCode: `class Solution {\n    public boolean isPalindrome(int x) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "isPalindromeNumber",
    archetype: "INT_TO_BOOL",
    testCases: [
      { input: "121", expectedOutput: "True", hidden: false },
      { input: "-121", expectedOutput: "False", hidden: false },
      { input: "10", expectedOutput: "False", hidden: false },
      { input: "0", expectedOutput: "True", hidden: true },
      { input: "1221", expectedOutput: "True", hidden: true },
      { input: "1234321", expectedOutput: "True", hidden: true },
      { input: "1000021", expectedOutput: "False", hidden: true },
      { input: "-101", expectedOutput: "False", hidden: true }
    ]
  },
  {
    id: 22,
    title: "String Compression",
    difficulty: "MEDIUM",
    category: "STRING",
    description: "Given an array of characters chars, compress it using the following algorithm: Begin with an empty string s. For each group of consecutive repeating characters in chars: If the group's length is 1, append the character to s. Otherwise, append the character followed by the group's length. Return the new length of the array after compression.",
    constraints: "1 <= chars.length <= 2000\nchars[i] is a lowercase English letter, uppercase English letter, digit, or symbol.",
    starterCode: `class Solution {\n    public int compress(char[] chars) {\n        // Write your solution here\n        return 0;\n    }\n}`,
    methodName: "compress",
    archetype: "STRING_COMPRESS",
    testCases: [
      { input: "a a b b c c c", expectedOutput: "6", hidden: false },
      { input: "a", expectedOutput: "1", hidden: false },
      { input: "a b b b b b b b b b b b", expectedOutput: "4", hidden: false },
      { input: "a a a a a", expectedOutput: "2", hidden: true },
      { input: "a b c d", expectedOutput: "4", hidden: true },
      { input: "o o o p p q", expectedOutput: "5", hidden: true },
      { input: "z z z z z z z z z z", expectedOutput: "3", hidden: true },
      { input: "m n n o o o", expectedOutput: "5", hidden: true }
    ]
  },
  {
    id: 23,
    title: "Find the First Occurrence in a String",
    difficulty: "EASY",
    category: "STRING",
    description: "Given two strings needle and haystack, return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.",
    constraints: "1 <= haystack.length, needle.length <= 10^4\nhaystack and needle consist of only lowercase English characters.",
    starterCode: `class Solution {\n    public int strStr(String haystack, String needle) {\n        // Write your solution here\n        return -1;\n    }\n}`,
    methodName: "strStr",
    archetype: "TWO_STRINGS_TO_INT",
    testCases: [
      { input: "sadbutsad\nsad", expectedOutput: "0", hidden: false },
      { input: "leetcode\nleeto", expectedOutput: "-1", hidden: false },
      { input: "hello\nll", expectedOutput: "2", hidden: false },
      { input: "a\na", expectedOutput: "0", hidden: true },
      { input: "mississippi\nissip", expectedOutput: "4", hidden: true },
      { input: "abc\nd", expectedOutput: "-1", hidden: true },
      { input: "aaa\naa", expectedOutput: "0", hidden: true },
      { input: "abcdef\ndef", expectedOutput: "3", hidden: true }
    ]
  },
  {
    id: 24,
    title: "Longest Common Prefix",
    difficulty: "EASY",
    category: "STRING",
    description: "Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string \"\".",
    constraints: "1 <= strs.length <= 200\n0 <= strs[i].length <= 200\nstrs[i] consists of only lowercase English letters.",
    starterCode: `class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        // Write your solution here\n        return \"\";\n    }\n}`,
    methodName: "longestCommonPrefix",
    archetype: "STR_ARRAY_TO_STRING",
    testCases: [
      { input: "flower flow flight", expectedOutput: "fl", hidden: false },
      { input: "dog racecar car", expectedOutput: "", hidden: false },
      { input: "interspecies interstellar interstate", expectedOutput: "inters", hidden: false },
      { input: "throne throne", expectedOutput: "throne", hidden: true },
      { input: "a", expectedOutput: "a", hidden: true },
      { input: "ab a", expectedOutput: "a", hidden: true },
      { input: "prefix pre prepare", expectedOutput: "pre", hidden: true },
      { input: "cir car", expectedOutput: "c", hidden: true }
    ]
  },
  {
    id: 25,
    title: "Valid Parentheses",
    difficulty: "EASY",
    category: "STACK",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Open brackets must be closed by the same type of brackets in the correct order, and every close bracket has a corresponding open bracket.",
    constraints: "1 <= s.length <= 10^4\ns consists only of parentheses '()[]{}'.",
    starterCode: `class Solution {\n    public boolean isValid(String s) {\n        // Write your solution here\n        return false;\n    }\n}`,
    methodName: "isValid",
    archetype: "STRING_TO_BOOL",
    testCases: [
      { input: "()", expectedOutput: "True", hidden: false },
      { input: "()[]{}", expectedOutput: "True", hidden: false },
      { input: "(]", expectedOutput: "False", hidden: false },
      { input: "([{}])", expectedOutput: "True", hidden: true },
      { input: "(((", expectedOutput: "False", hidden: true },
      { input: "]", expectedOutput: "False", hidden: true },
      { input: "{[]}", expectedOutput: "True", hidden: true },
      { input: "([)]", expectedOutput: "False", hidden: true }
    ]
  }
];
