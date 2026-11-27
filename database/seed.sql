-- ==============================================================================
-- DevMirror Database Seed Data (PostgreSQL)
-- Development fixtures: 100 Curated DSA Problems with Validated Test Cases
-- Fully idempotent insertion that preserves existing problem IDs and submissions
-- ==============================================================================

-- 1. Insert Sample Developers
INSERT INTO developers (username, email, full_name, github_handle)
VALUES 
    ('alex_coder', 'alex.coder@devmirror.local', 'Alex Morgan', 'alexmorgan-dev'),
    ('priya_tech', 'priya.tech@devmirror.local', 'Priya Sharma', 'priyasharma-code')
ON CONFLICT (username) DO NOTHING;

-- 2. Insert Sample Coding Sessions
INSERT INTO coding_sessions (developer_id, title, session_type, status, started_at, ended_at)
SELECT 1, 'Two Sum Optimization Problem', 'PROBLEM_SOLVING', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '2 hours', CURRENT_TIMESTAMP - INTERVAL '1 hour 30 minutes'
WHERE EXISTS (SELECT 1 FROM developers WHERE id = 1) AND NOT EXISTS (SELECT 1 FROM coding_sessions WHERE title = 'Two Sum Optimization Problem');

INSERT INTO coding_sessions (developer_id, title, session_type, status, started_at, ended_at)
SELECT 1, 'Refactoring Order Processing Service', 'PROJECT_DEV', 'IN_PROGRESS', CURRENT_TIMESTAMP - INTERVAL '45 minutes', NULL
WHERE EXISTS (SELECT 1 FROM developers WHERE id = 1) AND NOT EXISTS (SELECT 1 FROM coding_sessions WHERE title = 'Refactoring Order Processing Service');

INSERT INTO coding_sessions (developer_id, title, session_type, status, started_at, ended_at)
SELECT 2, 'Memory Leak Investigation in Worker Thread', 'DEBUGGING', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '3 hours', CURRENT_TIMESTAMP - INTERVAL '2 hours'
WHERE EXISTS (SELECT 1 FROM developers WHERE id = 2) AND NOT EXISTS (SELECT 1 FROM coding_sessions WHERE title = 'Memory Leak Investigation in Worker Thread');

-- 3. Insert 100 Coding Problems Idempotently

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Two Sum', 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.', 'EASY', 'ARRAY', 'Java', 'class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[]{};
    }
}', '2 <= nums.length <= 10^4
-10^9 <= nums[i] <= 10^9
-10^9 <= target <= 10^9
Only one valid answer exists.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Two Sum'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Contains Duplicate', 'Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.', 'EASY', 'ARRAY', 'Java', 'class Solution {
    public boolean containsDuplicate(int[] nums) {
        // Write your solution here
        return false;
    }
}', '1 <= nums.length <= 10^5
-10^9 <= nums[i] <= 10^9'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Contains Duplicate'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Valid Anagram', 'Given two strings s and t, return true if t is an anagram of s, and false otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.', 'EASY', 'HASHING', 'Java', 'class Solution {
    public boolean isAnagram(String s, String t) {
        // Write your solution here
        return false;
    }
}', '1 <= s.length, t.length <= 5 * 10^4
s and t consist of lowercase English letters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Valid Anagram'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Group Anagrams', 'Given an array of strings strs, group the anagrams together. You can return the answer in any order. The output groups are represented as space-separated anagram groups.', 'MEDIUM', 'HASHING', 'Java', 'import java.util.*;
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // Write your solution here
        return new ArrayList<>();
    }
}', '1 <= strs.length <= 10^4
0 <= strs[i].length <= 100
strs[i] consists of lowercase English letters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Group Anagrams'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Top K Frequent Elements', 'Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order. The output elements should be space-separated.', 'MEDIUM', 'HASHING', 'Java', 'class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        // Write your solution here
        return new int[]{};
    }
}', '1 <= nums.length <= 10^5
-10^4 <= nums[i] <= 10^4
k is in the range [1, the number of unique elements in the array].
It is guaranteed that the answer is unique.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Top K Frequent Elements'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Product of Array Except Self', 'Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i]. The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operation.', 'MEDIUM', 'ARRAY', 'Java', 'class Solution {
    public int[] productExceptSelf(int[] nums) {
        // Write your solution here
        return new int[]{};
    }
}', '2 <= nums.length <= 10^5
-30 <= nums[i] <= 30'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Product of Array Except Self'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Maximum Subarray', 'Given an integer array nums, find the subarray with the largest sum, and return its sum.', 'MEDIUM', 'ARRAY', 'Java', 'class Solution {
    public int maxSubArray(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= nums.length <= 10^5
-10^4 <= nums[i] <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Maximum Subarray'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Maximum Product Subarray', 'Given an integer array nums, find a subarray that has the largest product, and return the product.', 'MEDIUM', 'ARRAY', 'Java', 'class Solution {
    public int maxProduct(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= nums.length <= 2 * 10^4
-10 <= nums[i] <= 10'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Maximum Product Subarray'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Find the Duplicate Number', 'Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive. There is only one repeated number in nums, return this repeated number. You must solve the problem without modifying the array nums and using only constant extra space.', 'MEDIUM', 'ARRAY', 'Java', 'class Solution {
    public int findDuplicate(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= n <= 10^5
nums.length == n + 1
1 <= nums[i] <= n
All integers in nums appear only once except for precisely one integer which appears two or more times.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Find the Duplicate Number'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Missing Number', 'Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.', 'EASY', 'ARRAY', 'Java', 'class Solution {
    public int missingNumber(int[] nums) {
        // Write your solution here
        return 0;
    }
}', 'n == nums.length
1 <= n <= 10^4
0 <= nums[i] <= n
All numbers of nums are unique.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Missing Number'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Majority Element', 'Given an array nums of size n, return the majority element. The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.', 'EASY', 'ARRAY', 'Java', 'class Solution {
    public int majorityElement(int[] nums) {
        // Write your solution here
        return 0;
    }
}', 'n == nums.length
1 <= n <= 5 * 10^4
-10^9 <= nums[i] <= 10^9'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Majority Element'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Longest Consecutive Sequence', 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time.', 'MEDIUM', 'HASHING', 'Java', 'class Solution {
    public int longestConsecutive(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '0 <= nums.length <= 10^5
-10^9 <= nums[i] <= 10^9'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Longest Consecutive Sequence'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Move Zeroes', 'Given an integer array nums, move all 0''s to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array.', 'EASY', 'ARRAY', 'Java', 'class Solution {
    public void moveZeroes(int[] nums) {
        // Write your solution here
    }
}', '1 <= nums.length <= 10^4
-2^31 <= nums[i] <= 2^31 - 1'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Move Zeroes'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Merge Sorted Array', 'You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively. Merge nums1 and nums2 into a single array sorted in non-decreasing order.', 'EASY', 'ARRAY', 'Java', 'class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        // Write your solution here
    }
}', 'nums1.length == m + n
nums2.length == n
0 <= m, n <= 200
1 <= m + n <= 200
-10^9 <= nums1[i], nums2[j] <= 10^9'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Merge Sorted Array'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Best Time to Buy and Sell Stock', 'You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.', 'EASY', 'ARRAY', 'Java', 'class Solution {
    public int maxProfit(int[] prices) {
        // Write your solution here
        return 0;
    }
}', '1 <= prices.length <= 10^5
0 <= prices[i] <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Best Time to Buy and Sell Stock'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Reverse String', 'Write a function that reverses a string. The input string is given as an array of characters s. You must do this by modifying the input array in-place with O(1) extra memory.', 'EASY', 'STRING', 'Java', 'class Solution {
    public void reverseString(char[] s) {
        // Write your solution here
    }
}', '1 <= s.length <= 10^5
s[i] is a printable ascii character.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Reverse String'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Reverse Words in a String', 'Given an input string s, reverse the order of the words. A word is defined as a sequence of non-space characters. The words in s will be separated by at least one space. Return a string of the words in reverse order concatenated by a single space.', 'MEDIUM', 'STRING', 'Java', 'class Solution {
    public String reverseWords(String s) {
        // Write your solution here
        return "";
    }
}', '1 <= s.length <= 10^4
s contains English letters (upper-case and lower-case), digits, and spaces '' ''.
There is at least one word in s.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Reverse Words in a String'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Longest Substring Without Repeating Characters', 'Given a string s, find the length of the longest substring without repeating characters.', 'MEDIUM', 'STRING', 'Java', 'class Solution {
    public int lengthOfLongestSubstring(String s) {
        // Write your solution here
        return 0;
    }
}', '0 <= s.length <= 5 * 10^4
s consists of English letters, digits, symbols and spaces.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Longest Substring Without Repeating Characters'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Valid Palindrome', 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string s, return true if it is a palindrome, or false otherwise.', 'EASY', 'STRING', 'Java', 'class Solution {
    public boolean isPalindrome(String s) {
        // Write your solution here
        return false;
    }
}', '1 <= s.length <= 2 * 10^5
s consists only of printable ASCII characters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Valid Palindrome'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Longest Palindromic Substring', 'Given a string s, return the longest palindromic substring in s.', 'MEDIUM', 'STRING', 'Java', 'class Solution {
    public String longestPalindrome(String s) {
        // Write your solution here
        return "";
    }
}', '1 <= s.length <= 1000
s consist of only digits and English letters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Longest Palindromic Substring'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Palindrome Number', 'Given an integer x, return true if x is a palindrome, and false otherwise. An integer is a palindrome when it reads the same forward and backward.', 'EASY', 'STRING', 'Java', 'class Solution {
    public boolean isPalindrome(int x) {
        // Write your solution here
        return false;
    }
}', '-2^31 <= x <= 2^31 - 1'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Palindrome Number'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'String Compression', 'Given an array of characters chars, compress it using the following algorithm: Begin with an empty string s. For each group of consecutive repeating characters in chars: If the group''s length is 1, append the character to s. Otherwise, append the character followed by the group''s length. Return the new length of the array after compression.', 'MEDIUM', 'STRING', 'Java', 'class Solution {
    public int compress(char[] chars) {
        // Write your solution here
        return 0;
    }
}', '1 <= chars.length <= 2000
chars[i] is a lowercase English letter, uppercase English letter, digit, or symbol.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('String Compression'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Find the First Occurrence in a String', 'Given two strings needle and haystack, return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.', 'EASY', 'STRING', 'Java', 'class Solution {
    public int strStr(String haystack, String needle) {
        // Write your solution here
        return -1;
    }
}', '1 <= haystack.length, needle.length <= 10^4
haystack and needle consist of only lowercase English characters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Find the First Occurrence in a String'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Longest Common Prefix', 'Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string "".', 'EASY', 'STRING', 'Java', 'class Solution {
    public String longestCommonPrefix(String[] strs) {
        // Write your solution here
        return "";
    }
}', '1 <= strs.length <= 200
0 <= strs[i].length <= 200
strs[i] consists of only lowercase English letters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Longest Common Prefix'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Valid Parentheses', 'Given a string s containing just the characters ''('', '')'', ''{'', ''}'', ''['' and '']'', determine if the input string is valid. Open brackets must be closed by the same type of brackets in the correct order, and every close bracket has a corresponding open bracket.', 'EASY', 'STACK', 'Java', 'class Solution {
    public boolean isValid(String s) {
        // Write your solution here
        return false;
    }
}', '1 <= s.length <= 10^4
s consists only of parentheses ''()[]{}''.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Valid Parentheses'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Two Sum II', 'Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number. Return the indices of the two numbers, index1 and index2, added by one as an integer array [index1, index2] of length 2.', 'MEDIUM', 'TWO_POINTERS', 'Java', 'class Solution {
    public int[] twoSum(int[] numbers, int target) {
        // Write your solution here
        return new int[]{};
    }
}', '2 <= numbers.length <= 3 * 10^4
-1000 <= numbers[i] <= 1000
numbers is sorted in non-decreasing order.
-1000 <= target <= 1000
The tests are generated such that there is exactly one solution.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Two Sum II'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT '3Sum', 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0. Notice that the solution set must not contain duplicate triplets.', 'MEDIUM', 'TWO_POINTERS', 'Java', 'import java.util.*;
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        // Write your solution here
        return new ArrayList<>();
    }
}', '3 <= nums.length <= 3000
-10^5 <= nums[i] <= 10^5'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('3Sum'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Container With Most Water', 'You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.', 'MEDIUM', 'TWO_POINTERS', 'Java', 'class Solution {
    public int maxArea(int[] height) {
        // Write your solution here
        return 0;
    }
}', 'n == height.length
2 <= n <= 10^5
0 <= height[i] <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Container With Most Water'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Remove Duplicates from Sorted Array', 'Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Then return the number of unique elements in nums.', 'EASY', 'TWO_POINTERS', 'Java', 'class Solution {
    public int removeDuplicates(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= nums.length <= 3 * 10^4
-100 <= nums[i] <= 100
nums is sorted in non-decreasing order.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Remove Duplicates from Sorted Array'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Squares of a Sorted Array', 'Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.', 'EASY', 'TWO_POINTERS', 'Java', 'class Solution {
    public int[] sortedSquares(int[] nums) {
        // Write your solution here
        return new int[]{};
    }
}', '1 <= nums.length <= 10^4
-10^4 <= nums[i] <= 10^4
nums is sorted in non-decreasing order.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Squares of a Sorted Array'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Minimum Size Subarray Sum', 'Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead.', 'MEDIUM', 'SLIDING_WINDOW', 'Java', 'class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= target <= 10^9
1 <= nums.length <= 10^5
1 <= nums[i] <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Minimum Size Subarray Sum'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Permutation in String', 'Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise. In other words, return true if one of s1''s permutations is the substring of s2.', 'MEDIUM', 'SLIDING_WINDOW', 'Java', 'class Solution {
    public boolean checkInclusion(String s1, String s2) {
        // Write your solution here
        return false;
    }
}', '1 <= s1.length, s2.length <= 10^4
s1 and s2 consist of lowercase English letters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Permutation in String'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Sliding Window Maximum', 'You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the max sliding window.', 'HARD', 'SLIDING_WINDOW', 'Java', 'class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        // Write your solution here
        return new int[]{};
    }
}', '1 <= nums.length <= 10^5
-10^4 <= nums[i] <= 10^4
1 <= k <= nums.length'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Sliding Window Maximum'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Binary Search', 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1. You must write an algorithm with O(log n) runtime complexity.', 'EASY', 'SEARCHING', 'Java', 'class Solution {
    public int search(int[] nums, int target) {
        // Write your solution here
        return -1;
    }
}', '1 <= nums.length <= 10^4
-10^4 < nums[i], target < 10^4
All the integers in nums are unique.
nums is sorted in ascending order.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Binary Search'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Search Insert Position', 'Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order. You must write an algorithm with O(log n) runtime complexity.', 'EASY', 'SEARCHING', 'Java', 'class Solution {
    public int searchInsert(int[] nums, int target) {
        // Write your solution here
        return 0;
    }
}', '1 <= nums.length <= 10^4
-10^4 <= nums[i] <= 10^4
nums contains distinct values sorted in ascending order.
-10^4 <= target <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Search Insert Position'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Search in Rotated Sorted Array', 'There is an integer array nums sorted in ascending order (with distinct values). Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums. You must write an algorithm with O(log n) runtime complexity.', 'MEDIUM', 'SEARCHING', 'Java', 'class Solution {
    public int search(int[] nums, int target) {
        // Write your solution here
        return -1;
    }
}', '1 <= nums.length <= 5000
-10^4 <= nums[i] <= 10^4
All values of nums are unique.
nums is an ascending array that is possibly rotated.
-10^4 <= target <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Search in Rotated Sorted Array'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Find Minimum in Rotated Sorted Array', 'Suppose an array of length n sorted in ascending order is rotated between 1 and n times. Given the sorted rotated array nums of unique elements, return the minimum element of this array. You must write an algorithm that runs in O(log n) time.', 'MEDIUM', 'SEARCHING', 'Java', 'class Solution {
    public int findMin(int[] nums) {
        // Write your solution here
        return 0;
    }
}', 'n == nums.length
1 <= n <= 5000
-5000 <= nums[i] <= 5000
All the integers of nums are unique.
nums is sorted and rotated between 1 and n times.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Find Minimum in Rotated Sorted Array'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'First and Last Position of Element', 'Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If target is not found in the array, return [-1, -1]. You must write an algorithm with O(log n) runtime complexity.', 'MEDIUM', 'SEARCHING', 'Java', 'class Solution {
    public int[] searchRange(int[] nums, int target) {
        // Write your solution here
        return new int[]{-1, -1};
    }
}', '0 <= nums.length <= 10^5
-10^9 <= nums[i] <= 10^9
nums is a non-decreasing array.
-10^9 <= target <= 10^9'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('First and Last Position of Element'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Sqrt(x)', 'Given a non-negative integer x, return the square root of x rounded down to the nearest integer. The returned integer should be non-negative as well. You must not use any built-in exponent function or operator.', 'EASY', 'SEARCHING', 'Java', 'class Solution {
    public int mySqrt(int x) {
        // Write your solution here
        return 0;
    }
}', '0 <= x <= 2^31 - 1'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Sqrt(x)'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Koko Eating Bananas', 'Koko loves to eat bananas. There are n piles of bananas, the ith pile has piles[i] bananas. Koko can decide her bananas-per-hour eating speed of k. Each hour, she chooses some pile of bananas and eats k bananas from that pile. Return the minimum integer k such that she can eat all the bananas within h hours.', 'MEDIUM', 'SEARCHING', 'Java', 'class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        // Write your solution here
        return 0;
    }
}', '1 <= piles.length <= 10^4
piles.length <= h <= 10^9
1 <= piles[i] <= 10^9'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Koko Eating Bananas'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Median of Two Sorted Arrays', 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).', 'HARD', 'SEARCHING', 'Java', 'class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        // Write your solution here
        return 0.0;
    }
}', 'nums1.length == m
nums2.length == n
0 <= m <= 1000
0 <= n <= 1000
1 <= m + n <= 2000
-10^6 <= nums1[i], nums2[i] <= 10^6'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Median of Two Sorted Arrays'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Reverse Linked List', 'Given the head of a singly linked list, reverse the list, and return the reversed list.', 'EASY', 'LINKED_LIST', 'Java', '/**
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
}', 'The number of nodes in the list is the range [0, 5000].
-5000 <= Node.val <= 5000'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Reverse Linked List'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Merge Two Sorted Lists', 'You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.', 'EASY', 'LINKED_LIST', 'Java', '/**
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
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes in both lists is in the range [0, 50].
-100 <= Node.val <= 100
Both list1 and list2 are sorted in non-decreasing order.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Merge Two Sorted Lists'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Linked List Cycle', 'Given head, the head of a linked list, determine if the linked list has a cycle in it. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Return true if there is a cycle in the linked list. Otherwise, return false.', 'EASY', 'LINKED_LIST', 'Java', '/**
 * Definition for singly-linked list.
 * class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode(int x) {
 *         val = x;
 *         next = null;
 *     }
 * }
 */
class Solution {
    public boolean hasCycle(ListNode head) {
        // Write your solution here
        return false;
    }
}', 'The number of the nodes in the list is in the range [0, 10^4].
-10^5 <= Node.val <= 10^5
pos is -1 or a valid index in the linked-list.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Linked List Cycle'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Remove Nth Node from End', 'Given the head of a linked list, remove the nth node from the end of the list and return its head.', 'MEDIUM', 'LINKED_LIST', 'Java', '/**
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
    public ListNode removeNthFromEnd(ListNode head, int n) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes in the list is sz.
1 <= sz <= 30
0 <= Node.val <= 100
1 <= n <= sz'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Remove Nth Node from End'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Middle of the Linked List', 'Given the head of a singly linked list, return the middle node of the linked list. If there are two middle nodes, return the second middle node.', 'EASY', 'LINKED_LIST', 'Java', '/**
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
    public ListNode middleNode(ListNode head) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes in the list is in the range [1, 100].
1 <= Node.val <= 100'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Middle of the Linked List'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Palindrome Linked List', 'Given the head of a singly linked list, return true if it is a palindrome or false otherwise.', 'EASY', 'LINKED_LIST', 'Java', '/**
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
    public boolean isPalindrome(ListNode head) {
        // Write your solution here
        return false;
    }
}', 'The number of nodes in the list is in the range [1, 10^5].
0 <= Node.val <= 9'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Palindrome Linked List'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Add Two Numbers', 'You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.', 'MEDIUM', 'LINKED_LIST', 'Java', '/**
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
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes in each linked list is in the range [1, 100].
0 <= Node.val <= 9
It is guaranteed that the list represents a number that does not have leading zeros.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Add Two Numbers'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Intersection of Two Linked Lists', 'Given the heads of two singly linked-lists headA and headB, return the value of the node at which the two lists intersect. If the two linked lists have no intersection at all, return null (printed as No intersection).', 'EASY', 'LINKED_LIST', 'Java', '/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode(int x) {
 *         val = x;
 *         next = null;
 *     }
 * }
 */
class Solution {
    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes of listA is in the m.
The number of nodes of listB is in the n.
1 <= m, n <= 3 * 10^4
1 <= Node.val <= 10^5'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Intersection of Two Linked Lists'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Rotate List', 'Given the head of a linked list, rotate the list to the right by k places.', 'MEDIUM', 'LINKED_LIST', 'Java', '/**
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
    public ListNode rotateRight(ListNode head, int k) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes in the list is in the range [0, 500].
-100 <= Node.val <= 100
0 <= k <= 2 * 10^9'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Rotate List'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Reorder List', 'You are given the head of a singly linked-list: L0 → L1 → … → Ln - 1 → Ln. Reorder the list to be on the following form: L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → … You may not modify the values in the list''s nodes. Only nodes themselves may be changed.', 'MEDIUM', 'LINKED_LIST', 'Java', '/**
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
    public void reorderList(ListNode head) {
        // Write your solution here
    }
}', 'The number of nodes in the list is in the range [1, 5 * 10^4].
1 <= Node.val <= 1000'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Reorder List'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Implement Stack Using Queues', 'Implement a last-in-first-out (LIFO) stack using only two queues. The implemented stack should support all the functions of a normal stack (push, top, pop, and empty). Operations are provided as space-separated command tokens: PUSH x, POP, TOP, EMPTY.', 'EASY', 'STACK', 'Java', 'import java.util.*;
class MyStack {
    public MyStack() {}
    public void push(int x) {}
    public int pop() { return 0; }
    public int top() { return 0; }
    public boolean empty() { return false; }
}', '1 <= x <= 9
At most 100 calls will be made to push, pop, top, and empty.
All the calls to pop and top are valid.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Implement Stack Using Queues'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Implement Queue Using Stacks', 'Implement a first-in-first-out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty). Operations are provided as space-separated command tokens: PUSH x, POP, PEEK, EMPTY.', 'EASY', 'QUEUE', 'Java', 'import java.util.*;
class MyQueue {
    public MyQueue() {}
    public void push(int x) {}
    public int pop() { return 0; }
    public int peek() { return 0; }
    public boolean empty() { return false; }
}', '1 <= x <= 9
At most 100 calls will be made to push, pop, peek, and empty.
All the calls to pop and peek are valid.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Implement Queue Using Stacks'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Min Stack', 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time. Implement the MinStack class with push(val), pop(), top(), and getMin().', 'MEDIUM', 'STACK', 'Java', 'import java.util.*;
class MinStack {
    public MinStack() {}
    public void push(int val) {}
    public void pop() {}
    public int top() { return 0; }
    public int getMin() { return 0; }
}', '-2^31 <= val <= 2^31 - 1
Methods pop, top and getMin operations will always be called on non-empty stacks.
At most 3 * 10^4 calls will be made to push, pop, top, and getMin.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Min Stack'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Daily Temperatures', 'Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.', 'MEDIUM', 'STACK', 'Java', 'class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        // Write your solution here
        return new int[]{};
    }
}', '1 <= temperatures.length <= 10^5
30 <= temperatures[i] <= 100'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Daily Temperatures'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Next Greater Element I', 'The next greater element of some element x in an array is the first greater element that is to the right of x in the same array. You are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2. Return an array ans of length nums1.length such that ans[i] is the next greater element as described above.', 'EASY', 'STACK', 'Java', 'class Solution {
    public int[] nextGreaterElement(int[] nums1, int[] nums2) {
        // Write your solution here
        return new int[]{};
    }
}', '1 <= nums1.length <= nums2.length <= 1000
0 <= nums1[i], nums2[i] <= 10^4
All integers in nums1 and nums2 are unique.
All the integers of nums1 also appear in nums2.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Next Greater Element I'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Evaluate Reverse Polish Notation', 'You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation (Postfix notation). Evaluate the expression. Return an integer that represents the value of the expression.', 'MEDIUM', 'STACK', 'Java', 'class Solution {
    public int evalRPN(String[] tokens) {
        // Write your solution here
        return 0;
    }
}', '1 <= tokens.length <= 10^4
tokens[i] is either an operator: "+", "-", "*", or "/", or an integer in the range [-200, 200].'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Evaluate Reverse Polish Notation'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Largest Rectangle in Histogram', 'Given an array of integers heights representing the histogram''s bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.', 'HARD', 'STACK', 'Java', 'class Solution {
    public int largestRectangleArea(int[] heights) {
        // Write your solution here
        return 0;
    }
}', '1 <= heights.length <= 10^5
0 <= heights[i] <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Largest Rectangle in Histogram'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Simplify Path', 'Given an absolute path for a Unix-style file system, which begins with a slash ''/'', transform this path into its simplified canonical path.', 'MEDIUM', 'STACK', 'Java', 'class Solution {
    public String simplifyPath(String path) {
        // Write your solution here
        return "";
    }
}', '1 <= path.length <= 3000
path consists of English letters, digits, period ''.'', slash ''/'' or ''_''.
path is a valid absolute Unix path.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Simplify Path'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Maximum Depth of Binary Tree', 'Given the root of a binary tree, return its maximum depth. A binary tree''s maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.', 'EASY', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public int maxDepth(TreeNode root) {
        // Write your solution here
        return 0;
    }
}', 'The number of nodes in the tree is in the range [0, 10^4].
-100 <= Node.val <= 100'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Maximum Depth of Binary Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Invert Binary Tree', 'Given the root of a binary tree, invert the tree, and return its root.', 'EASY', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public TreeNode invertTree(TreeNode root) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes in the tree is in the range [0, 100].
-100 <= Node.val <= 100'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Invert Binary Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Same Tree', 'Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.', 'EASY', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        // Write your solution here
        return false;
    }
}', 'The number of nodes in both trees is in the range [0, 100].
-10^4 <= Node.val <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Same Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Subtree of Another Tree', 'Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot and false otherwise.', 'EASY', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public boolean isSubtree(TreeNode root, TreeNode subRoot) {
        // Write your solution here
        return false;
    }
}', 'The number of nodes in the root tree is in the range [1, 2000].
The number of nodes in the subRoot tree is in the range [1, 1000].
-10^4 <= root.val, subRoot.val <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Subtree of Another Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Binary Tree Level Order Traversal', 'Given the root of a binary tree, return the level order traversal of its nodes'' values (i.e., from left to right, level by level). Each level is printed on a separate line.', 'MEDIUM', 'TREE', 'Java', 'import java.util.*;
/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        // Write your solution here
        return new ArrayList<>();
    }
}', 'The number of nodes in the tree is in the range [0, 2000].
-1000 <= Node.val <= 1000'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Binary Tree Level Order Traversal'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Diameter of Binary Tree', 'Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root.', 'EASY', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public int diameterOfBinaryTree(TreeNode root) {
        // Write your solution here
        return 0;
    }
}', 'The number of nodes in the tree is in the range [1, 10^4].
-100 <= Node.val <= 100'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Diameter of Binary Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Balanced Binary Tree', 'Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.', 'EASY', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public boolean isBalanced(TreeNode root) {
        // Write your solution here
        return false;
    }
}', 'The number of nodes in the tree is in the range [0, 5000].
-10^4 <= Node.val <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Balanced Binary Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Lowest Common Ancestor of a Binary Tree', 'Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree. The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants.', 'MEDIUM', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode(int x) { val = x; }
 * }
 */
class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes in the tree is in the range [2, 10^5].
-10^9 <= Node.val <= 10^9
All Node.val are unique.
p != q
p and q will exist in the tree.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Lowest Common Ancestor of a Binary Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Validate Binary Search Tree', 'Given the root of a binary tree, determine if it is a valid binary search tree (BST). A valid BST is defined as follows: The left subtree of a node contains only nodes with keys strictly less than the node''s key. The right subtree of a node contains only nodes with keys strictly greater than the node''s key. Both the left and right subtrees must also be binary search trees.', 'MEDIUM', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public boolean isValidBST(TreeNode root) {
        // Write your solution here
        return false;
    }
}', 'The number of nodes in the tree is in the range [1, 10^4].
-2^31 <= Node.val <= 2^31 - 1'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Validate Binary Search Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Kth Smallest Element in a BST', 'Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.', 'MEDIUM', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public int kthSmallest(TreeNode root, int k) {
        // Write your solution here
        return 0;
    }
}', 'The number of nodes in the tree is n.
1 <= k <= n <= 10^4
0 <= Node.val <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Kth Smallest Element in a BST'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Construct Binary Tree from Traversal', 'Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree (printed as level order traversal).', 'MEDIUM', 'TREE', 'Java', '/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public TreeNode buildTree(int[] preorder, int[] inorder) {
        // Write your solution here
        return null;
    }
}', '1 <= preorder.length <= 3000
inorder.length == preorder.length
-3000 <= preorder[i], inorder[i] <= 3000
preorder and inorder consist of unique values.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Construct Binary Tree from Traversal'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Binary Tree Right Side View', 'Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.', 'MEDIUM', 'TREE', 'Java', 'import java.util.*;
/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        // Write your solution here
        return new ArrayList<>();
    }
}', 'The number of nodes in the tree is in the range [0, 100].
-100 <= Node.val <= 100'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Binary Tree Right Side View'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Kth Largest Element in an Array', 'Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in the sorted order, not the kth distinct element. Can you solve it without sorting?', 'MEDIUM', 'HEAP', 'Java', 'class Solution {
    public int findKthLargest(int[] nums, int k) {
        // Write your solution here
        return 0;
    }
}', '1 <= k <= nums.length <= 10^5
-10^4 <= nums[i] <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Kth Largest Element in an Array'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Last Stone Weight', 'You are given an array of integers stones where stones[i] is the weight of the ith stone. We are playing a game with the stones: each turn we choose the heaviest two stones with weights x and y with x <= y. If x == y, both stones are destroyed. If x != y, the stone of weight x is destroyed, and the stone of weight y has new weight y - x. At the end of the game, there is at most one stone left. Return the weight of the last remaining stone, or 0 if there are no stones left.', 'EASY', 'HEAP', 'Java', 'class Solution {
    public int lastStoneWeight(int[] stones) {
        // Write your solution here
        return 0;
    }
}', '1 <= stones.length <= 30
1 <= stones[i] <= 1000'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Last Stone Weight'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Find Median from Data Stream', 'The median is the middle value in an ordered integer list. Implement the MedianFinder class: MedianFinder() initializes the object, addNum(int num) adds the integer num from the data stream, and findMedian() returns the median of all elements so far. Input consists of space-separated operations: ADD x, FIND.', 'HARD', 'HEAP', 'Java', 'import java.util.*;
class MedianFinder {
    public MedianFinder() {}
    public void addNum(int num) {}
    public double findMedian() { return 0.0; }
}', '-10^5 <= num <= 10^5
There will be at least one element in the data structure before calling findMedian.
At most 5 * 10^4 calls will be made to addNum and findMedian.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Find Median from Data Stream'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Merge K Sorted Lists', 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.', 'HARD', 'HEAP', 'Java', '/**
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
    public ListNode mergeKLists(ListNode[] lists) {
        // Write your solution here
        return null;
    }
}', 'k == lists.length
0 <= k <= 10^4
0 <= lists[i].length <= 500
-10^4 <= lists[i][j] <= 10^4
lists[i] is sorted in ascending order.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Merge K Sorted Lists'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Task Scheduler', 'Given a characters array tasks, representing the tasks a CPU needs to do, where each letter represents a different task. Tasks could be done in any order. Each task is done in one unit of time. For each unit of time, the CPU could complete either one task or just be idle. However, there is a non-negative integer n that represents the cooldown period between two same tasks. Return the least number of units of times that the CPU will take to finish all the given tasks.', 'MEDIUM', 'HEAP', 'Java', 'class Solution {
    public int leastInterval(char[] tasks, int n) {
        // Write your solution here
        return 0;
    }
}', '1 <= tasks.length <= 10^4
tasks[i] is upper-case English letter.
The integer n is in the range [0, 100].'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Task Scheduler'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Number of Islands', 'Given an m x n 2D binary grid grid which represents a map of ''1''s (land) and ''0''s (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.', 'MEDIUM', 'GRAPH', 'Java', 'class Solution {
    public int numIslands(char[][] grid) {
        // Write your solution here
        return 0;
    }
}', 'm == grid.length
n == grid[i].length
1 <= m, n <= 300
grid[i][j] is ''0'' or ''1''.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Number of Islands'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Clone Graph', 'Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph. Each node in the graph contains a value (int) and a list (List[Node]) of its neighbors. Input is given as an adjacency list: node 1''s neighbors, node 2''s neighbors, etc. Output is the adjacency list of the cloned graph.', 'MEDIUM', 'GRAPH', 'Java', 'import java.util.*;
/*
// Definition for a Node.
class Node {
    public int val;
    public List<Node> neighbors;
    public Node() { val = 0; neighbors = new ArrayList<Node>(); }
    public Node(int _val) { val = _val; neighbors = new ArrayList<Node>(); }
    public Node(int _val, ArrayList<Node> _neighbors) { val = _val; neighbors = _neighbors; }
}
*/
class Solution {
    public Node cloneGraph(Node node) {
        // Write your solution here
        return null;
    }
}', 'The number of nodes in the graph is in the range [0, 100].
1 <= Node.val <= 100
Node.val is unique for each node.
There are no repeated edges and no self-loops in the graph.
The Graph is connected and all nodes can be visited starting from the given node.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Clone Graph'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Course Schedule', 'There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return true if you can finish all courses. Otherwise, return false.', 'MEDIUM', 'GRAPH', 'Java', 'class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        // Write your solution here
        return false;
    }
}', '1 <= numCourses <= 2000
0 <= prerequisites.length <= 5000
prerequisites[i].length == 2
0 <= ai, bi < numCourses
All the pairs prerequisites[i] are unique.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Course Schedule'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Rotting Oranges', 'You are given an m x n grid where each cell can have one of three values: 0 representing an empty cell, 1 representing a fresh orange, or 2 representing a rotten orange. Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.', 'MEDIUM', 'GRAPH', 'Java', 'class Solution {
    public int orangesRotting(int[][] grid) {
        // Write your solution here
        return 0;
    }
}', 'm == grid.length
n == grid[i].length
1 <= m, n <= 10
grid[i][j] is 0, 1, or 2.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Rotting Oranges'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Pacific Atlantic Water Flow', 'There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean. The Pacific touches the island''s left and top edges, and the Atlantic touches the island''s right and bottom edges. Water can only flow from a cell to an adjacent cell with an equal or lower height. Return a list of grid coordinates [r, c] where water can flow to both oceans.', 'MEDIUM', 'GRAPH', 'Java', 'import java.util.*;
class Solution {
    public List<List<Integer>> pacificAtlantic(int[][] heights) {
        // Write your solution here
        return new ArrayList<>();
    }
}', 'm == heights.length
n == heights[r].length
1 <= m, n <= 200
0 <= heights[r][c] <= 10^5'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Pacific Atlantic Water Flow'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Graph Valid Tree', 'Given n nodes labeled from 0 to n - 1 and a list of undirected edges (each edge is a pair of nodes), write a function to check whether these edges make up a valid tree.', 'MEDIUM', 'GRAPH', 'Java', 'class Solution {
    public boolean validTree(int n, int[][] edges) {
        // Write your solution here
        return false;
    }
}', '1 <= n <= 2000
0 <= edges.length <= 5000
edges[i].length == 2
0 <= ai, bi < n
ai != bi
There are no self-loops or repeated edges.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Graph Valid Tree'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Number of Connected Components', 'You have a graph of n nodes. You are given an integer n and an array edges where edges[i] = [ai, bi] indicates that there is an edge between ai and bi in the graph. Return the number of connected components in the graph.', 'MEDIUM', 'GRAPH', 'Java', 'class Solution {
    public int countComponents(int n, int[][] edges) {
        // Write your solution here
        return 0;
    }
}', '1 <= n <= 2000
0 <= edges.length <= 5000
edges[i].length == 2
0 <= ai, bi < n
ai != bi
There are no repeated edges.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Number of Connected Components'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Climbing Stairs', 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?', 'EASY', 'DP', 'Java', 'class Solution {
    public int climbStairs(int n) {
        // Write your solution here
        return 0;
    }
}', '1 <= n <= 45'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Climbing Stairs'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'House Robber', 'You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Return the maximum amount of money you can rob tonight without alerting the police.', 'MEDIUM', 'DP', 'Java', 'class Solution {
    public int rob(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= nums.length <= 100
0 <= nums[i] <= 400'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('House Robber'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'House Robber II', 'You are a professional robber planning to rob houses along a street. All houses at this place are arranged in a circle. That means the first house is the neighbor of the last one. Meanwhile, adjacent houses have a security system connected. Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.', 'MEDIUM', 'DP', 'Java', 'class Solution {
    public int rob(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= nums.length <= 100
0 <= nums[i] <= 1000'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('House Robber II'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Coin Change', 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.', 'MEDIUM', 'DP', 'Java', 'class Solution {
    public int coinChange(int[] coins, int amount) {
        // Write your solution here
        return -1;
    }
}', '1 <= coins.length <= 12
1 <= coins[i] <= 2^31 - 1
0 <= amount <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Coin Change'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Longest Increasing Subsequence', 'Given an integer array nums, return the length of the longest strictly increasing subsequence.', 'MEDIUM', 'DP', 'Java', 'class Solution {
    public int lengthOfLIS(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= nums.length <= 2500
-10^4 <= nums[i] <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Longest Increasing Subsequence'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Longest Common Subsequence', 'Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0. A subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.', 'MEDIUM', 'DP', 'Java', 'class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        // Write your solution here
        return 0;
    }
}', '1 <= text1.length, text2.length <= 1000
text1 and text2 consist of only lowercase English characters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Longest Common Subsequence'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Word Break', 'Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. Note that the same word in the dictionary may be reused multiple times in the segmentation.', 'MEDIUM', 'DP', 'Java', 'import java.util.*;
class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        // Write your solution here
        return false;
    }
}', '1 <= s.length <= 300
1 <= wordDict.length <= 1000
1 <= wordDict[i].length <= 20
s and wordDict[i] consist of only lowercase English letters.
All the strings of wordDict are unique.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Word Break'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Unique Paths', 'There is a robot on an m x n grid. The robot is initially located at the top-left corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]). The robot can only move either down or right at any point in time. Given the two integers m and n, return the number of possible unique paths that the robot can take to reach the bottom-right corner.', 'MEDIUM', 'DP', 'Java', 'class Solution {
    public int uniquePaths(int m, int n) {
        // Write your solution here
        return 0;
    }
}', '1 <= m, n <= 100'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Unique Paths'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Decode Ways', 'A message containing letters from A-Z can be encoded into numbers using the mapping: ''A'' -> "1", ''B'' -> "2", ..., ''Z'' -> "26". To decode an encoded message, all the digits must be grouped then mapped back into letters. Given a string s containing only digits, return the number of ways to decode it.', 'MEDIUM', 'DP', 'Java', 'class Solution {
    public int numDecodings(String s) {
        // Write your solution here
        return 0;
    }
}', '1 <= s.length <= 100
s contains only digits and may contain leading zero(s).'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Decode Ways'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Partition Equal Subset Sum', 'Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or false otherwise.', 'MEDIUM', 'DP', 'Java', 'class Solution {
    public boolean canPartition(int[] nums) {
        // Write your solution here
        return false;
    }
}', '1 <= nums.length <= 200
1 <= nums[i] <= 100'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Partition Equal Subset Sum'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Jump Game', 'You are given an integer array nums. You are initially positioned at the array''s first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.', 'MEDIUM', 'GREEDY', 'Java', 'class Solution {
    public boolean canJump(int[] nums) {
        // Write your solution here
        return false;
    }
}', '1 <= nums.length <= 10^4
0 <= nums[i] <= 10^5'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Jump Game'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Jump Game II', 'You are given a 0-indexed array of integers nums of length n. You are initially positioned at nums[0]. Each element nums[i] represents the maximum length of a forward jump from index i. Return the minimum number of jumps to reach nums[n - 1].', 'MEDIUM', 'GREEDY', 'Java', 'class Solution {
    public int jump(int[] nums) {
        // Write your solution here
        return 0;
    }
}', '1 <= nums.length <= 10^4
0 <= nums[i] <= 1000
It''s guaranteed that you can reach nums[n - 1].'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Jump Game II'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Merge Intervals', 'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input. Each interval is printed on a separate line as start end.', 'MEDIUM', 'GREEDY', 'Java', 'class Solution {
    public int[][] merge(int[][] intervals) {
        // Write your solution here
        return new int[][]{};
    }
}', '1 <= intervals.length <= 10^4
intervals[i].length == 2
0 <= starti <= endi <= 10^4'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Merge Intervals'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Insert Interval', 'You are given an array of non-overlapping intervals intervals where intervals[i] = [starti, endi] sorted in ascending order by starti. You are also given an interval newInterval = [start, end] that represents the start and end of another interval. Insert newInterval into intervals such that intervals is still sorted in ascending order and intervals still does not have any overlapping intervals. Return intervals after the insertion.', 'MEDIUM', 'GREEDY', 'Java', 'class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        // Write your solution here
        return new int[][]{};
    }
}', '0 <= intervals.length <= 10^4
intervals[i].length == 2
0 <= starti <= endi <= 10^5
intervals is sorted by starti in ascending order.
newInterval.length == 2
0 <= start <= end <= 10^5'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Insert Interval'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Subsets', 'Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order. Each subset is printed as space-separated integers on a separate line.', 'MEDIUM', 'BACKTRACKING', 'Java', 'import java.util.*;
class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        // Write your solution here
        return new ArrayList<>();
    }
}', '1 <= nums.length <= 10
-10 <= nums[i] <= 10
All the numbers of nums are unique.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Subsets'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Combination Sum', 'Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order. The same number may be chosen from candidates an unlimited number of times.', 'MEDIUM', 'BACKTRACKING', 'Java', 'import java.util.*;
class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        // Write your solution here
        return new ArrayList<>();
    }
}', '1 <= candidates.length <= 30
2 <= candidates[i] <= 40
All elements of candidates are distinct.
1 <= target <= 40'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Combination Sum'));

INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT 'Word Search', 'Given an m x n grid of characters board and a string word, return true if word exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.', 'MEDIUM', 'BACKTRACKING', 'Java', 'class Solution {
    public boolean exist(char[][] board, String word) {
        // Write your solution here
        return false;
    }
}', 'm == board.length
n = board[i].length
1 <= m, n <= 6
1 <= word.length <= 15
board and word consist of only lowercase and uppercase English letters.'
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER('Word Search'));

-- 4. Insert Test Cases for Problems Idempotently
-- Test cases for: Two Sum
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 7 11 15\n9', '0 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 7 11 15\n9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 2 4\n6', '1 2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 2 4\n6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3\n6', '0 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3\n6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 5 8 10 14\n19', '1 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 5 8 10 14\n19'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-3 4 3 90\n0', '0 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-3 4 3 90\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20 30 40 50 60\n110', '4 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20 30 40 50 60\n110'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 15 25 31 43 55\n80', '2 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 15 25 31 43 55\n80'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'100 200 500 800\n1000', '1 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'100 200 500 800\n1000'
  );
-- Test cases for: Contains Duplicate
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 1', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Contains Duplicate')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Contains Duplicate')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 1 3 3 4 3 2 4 2', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Contains Duplicate')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 1 3 3 4 3 2 4 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'42', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Contains Duplicate')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'42'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20 30 40 50 10', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Contains Duplicate')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20 30 40 50 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 -2 -3 -4 -1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Contains Duplicate')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 -2 -3 -4 -1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 1 2 3 4 5 6 7 8 9', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Contains Duplicate')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 1 2 3 4 5 6 7 8 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'100 200 300 400 500', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Contains Duplicate')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'100 200 300 400 500'
  );
-- Test cases for: Valid Anagram
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'anagram\nnagaram', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Anagram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'anagram\nnagaram'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'rat\ncar', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Anagram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'rat\ncar'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'listen\nsilent', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Anagram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'listen\nsilent'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a\na', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Anagram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a\na'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ab\na', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Anagram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ab\na'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'aacc\nccac', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Anagram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'aacc\nccac'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'racecar\ncarrace', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Anagram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'racecar\ncarrace'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'hello\nbello', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Anagram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'hello\nbello'
  );
-- Test cases for: Group Anagrams
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'eat tea tan ate nat bat', 'bat
eat tea ate
tan nat', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Group Anagrams')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'eat tea tan ate nat bat'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a', 'a', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Group Anagrams')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'stop pots tops', 'stop pots tops', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Group Anagrams')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'stop pots tops'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ab ba abc cba bca', 'ab ba
abc cba bca', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Group Anagrams')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ab ba abc cba bca'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'listen silent enlist google', 'google
listen silent enlist', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Group Anagrams')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'listen silent enlist google'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'cat dog tac god act', 'cat tac act
dog god', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Group Anagrams')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'cat dog tac god act'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'xyz zyx yxz', 'xyz zyx yxz', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Group Anagrams')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'xyz zyx yxz'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'hello world', 'hello
world', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Group Anagrams')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'hello world'
  );
-- Test cases for: Top K Frequent Elements
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 1 2 2 3\n2', '1 2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Top K Frequent Elements')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 1 2 2 3\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Top K Frequent Elements')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 4 4 6 6 7 8 8 8 8\n2', '8 4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Top K Frequent Elements')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 4 4 6 6 7 8 8 8 8\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 2 3 3 3\n1', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Top K Frequent Elements')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 2 3 3 3\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 5 5 5 1 2 3\n1', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Top K Frequent Elements')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 5 5 5 1 2 3\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 2 2 3 3 4 4 4\n1', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Top K Frequent Elements')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 2 2 3 3 4 4 4\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 -1 2 2 2\n1', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Top K Frequent Elements')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 -1 2 2 2\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20 10 20 30 10\n2', '10 20', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Top K Frequent Elements')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20 10 20 30 10\n2'
  );
-- Test cases for: Product of Array Except Self
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4', '24 12 8 6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Product of Array Except Self')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 1 0 -3 3', '0 0 9 0 0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Product of Array Except Self')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 1 0 -3 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 4 5', '60 40 30 24', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Product of Array Except Self')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 1 1', '1 1 1 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Product of Array Except Self')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 2', '2 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Product of Array Except Self')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0', '0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Product of Array Except Self')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 0 3 4', '0 12 0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Product of Array Except Self')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 0 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 -3 -4', '12 8 6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Product of Array Except Self')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 -3 -4'
  );
-- Test cases for: Maximum Subarray
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 1 -3 4 -1 2 1 -5 4', '6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 1 -3 4 -1 2 1 -5 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 4 -1 7 8', '23', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 4 -1 7 8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-5 -2 -8 -1 -4', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-5 -2 -8 -1 -4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '15', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 -1', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 -1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 -5 10 -5 10', '20', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 -5 10 -5 10'
  );
-- Test cases for: Maximum Product Subarray
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 -2 4', '6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Product Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 -2 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 0 -1', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Product Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 0 -1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 3 -4', '24', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Product Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 3 -4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2', '-2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Product Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Product Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 -2 -3 -4', '24', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Product Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 -2 -3 -4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 -5 -2 -4 3', '24', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Product Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 -5 -2 -4 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-3 0 1 -2', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Product Subarray')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-3 0 1 -2'
  );
-- Test cases for: Find the Duplicate Number
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 4 2 2', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the Duplicate Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 4 2 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1 3 4 2', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the Duplicate Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1 3 4 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3 3 3 3', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the Duplicate Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3 3 3 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the Duplicate Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 5 9 6 9 3 8 9 7 1', '9', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the Duplicate Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 5 9 6 9 3 8 9 7 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 4', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the Duplicate Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 3 1 4 2', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the Duplicate Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 3 1 4 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 4 6 6 6 2 3', '6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the Duplicate Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 4 6 6 6 2 3'
  );
-- Test cases for: Missing Number
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 0 1', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Missing Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 1', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Missing Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'9 6 4 2 3 5 7 0 1', '8', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Missing Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'9 6 4 2 3 5 7 0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Missing Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Missing Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Missing Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 2 3', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Missing Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 1 2 4 5', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Missing Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 1 2 4 5'
  );
-- Test cases for: Majority Element
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 2 3', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Majority Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2 1 1 1 2 2', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Majority Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2 1 1 1 2 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Majority Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'6 5 5', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Majority Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'6 5 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 1 2 3 1 1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Majority Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 1 2 3 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 -1 2', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Majority Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 -1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 7 7 8 8 7 7', '7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Majority Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 7 7 8 8 7 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'100 100 200', '100', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Majority Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'100 100 200'
  );
-- Test cases for: Longest Consecutive Sequence
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'100 4 200 1 3 2', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Consecutive Sequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'100 4 200 1 3 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 3 7 2 5 8 4 6 0 1', '9', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Consecutive Sequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 3 7 2 5 8 4 6 0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Consecutive Sequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'9 1 4 7 3 -1 0 5 8 -1 6', '7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Consecutive Sequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'9 1 4 7 3 -1 0 5 8 -1 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 0 1', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Consecutive Sequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Consecutive Sequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20 30', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Consecutive Sequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20 30'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 -1 0 1 2', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Consecutive Sequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 -1 0 1 2'
  );
-- Test cases for: Move Zeroes
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 1 0 3 12', '1 3 12 0 0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Move Zeroes')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 1 0 3 12'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Move Zeroes')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', '1 2 3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Move Zeroes')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0 1', '1 0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Move Zeroes')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1', '2 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Move Zeroes')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0 0 0', '0 0 0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Move Zeroes')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0 0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 0 5 0 6', '4 5 6 0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Move Zeroes')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 0 5 0 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 1 0', '1 0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Move Zeroes')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 1 0'
  );
-- Test cases for: Merge Sorted Array
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 0 0 0\n3\n2 5 6\n3', '1 2 2 3 5 6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 0 0 0\n3\n2 5 6\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1\n\n0', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1\n\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0\n0\n1\n1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0\n0\n1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 5 6 0 0 0\n3\n1 2 3\n3', '1 2 3 4 5 6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 5 6 0 0 0\n3\n1 2 3\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 0\n1\n1\n1', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 0\n1\n1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 0 0 3 3 3 0 0 0\n6\n1 2 2\n3', '-1 0 0 1 2 2 3 3 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 0 0 3 3 3 0 0 0\n6\n1 2 2\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 0 0 0\n3\n2 4 6\n3', '1 2 3 4 5 6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 0 0 0\n3\n2 4 6\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0\n0\n1 2\n2', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0\n0\n1 2\n2'
  );
-- Test cases for: Best Time to Buy and Sell Stock
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 1 5 3 6 4', '5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Best Time to Buy and Sell Stock')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 1 5 3 6 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 6 4 3 1', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Best Time to Buy and Sell Stock')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 6 4 3 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 4 1', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Best Time to Buy and Sell Stock')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 4 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Best Time to Buy and Sell Stock')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 2 6 5 0 3', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Best Time to Buy and Sell Stock')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 2 6 5 0 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Best Time to Buy and Sell Stock')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 4 3 2 1', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Best Time to Buy and Sell Stock')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 4 3 2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 2 1 0 1 2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Best Time to Buy and Sell Stock')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 2 1 0 1 2'
  );
-- Test cases for: Reverse String
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'hello', 'olleh', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'hello'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'Hannah', 'hannaH', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'Hannah'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a', 'a', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'racecar', 'racecar', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'racecar'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'devmirror', 'rorrimved', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'devmirror'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ab', 'ba', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ab'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'12345', '54321', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'12345'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'OpenAI', 'IAnepO', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'OpenAI'
  );
-- Test cases for: Reverse Words in a String
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'the sky is blue', 'blue is sky the', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Words in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'the sky is blue'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'  hello world  ', 'world hello', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Words in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'  hello world  '
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a good   example', 'example good a', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Words in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a good   example'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'Alice', 'Alice', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Words in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'Alice'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'  Bob    Loves  Alice   ', 'Alice Loves Bob', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Words in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'  Bob    Loves  Alice   '
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4', '4 3 2 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Words in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'word', 'word', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Words in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'word'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'   leading and trailing   ', 'trailing and leading', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Words in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'   leading and trailing   '
  );
-- Test cases for: Longest Substring Without Repeating Characters
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abcabcbb', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Substring Without Repeating Characters')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abcabcbb'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'bbbbb', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Substring Without Repeating Characters')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'bbbbb'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'pwwkew', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Substring Without Repeating Characters')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'pwwkew'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Substring Without Repeating Characters')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abcdef', '6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Substring Without Repeating Characters')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abcdef'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a b!a b!', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Substring Without Repeating Characters')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a b!a b!'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'dvdf', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Substring Without Repeating Characters')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'dvdf'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'tmmzuxt', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Substring Without Repeating Characters')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'tmmzuxt'
  );
-- Test cases for: Valid Palindrome
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A man, a plan, a canal: Panama', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Palindrome')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A man, a plan, a canal: Panama'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'race a car', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Palindrome')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'race a car'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E' ', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Palindrome')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E' '
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0P', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Palindrome')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0P'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ab_a', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Palindrome')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ab_a'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'Was it a car or a cat I saw?', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Palindrome')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'Was it a car or a cat I saw?'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'Madam, in Eden, I''m Adam.', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Palindrome')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'Madam, in Eden, I''m Adam.'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'hello', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Palindrome')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'hello'
  );
-- Test cases for: Longest Palindromic Substring
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'babad', 'bab', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Palindromic Substring')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'babad'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'cbbd', 'bb', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Palindromic Substring')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'cbbd'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a', 'a', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Palindromic Substring')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ac', 'a', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Palindromic Substring')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ac'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'racecar', 'racecar', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Palindromic Substring')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'racecar'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'noon', 'noon', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Palindromic Substring')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'noon'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abbcccbbbaf', 'bbcccbb', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Palindromic Substring')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abbcccbbbaf'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'aaaa', 'aaaa', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Palindromic Substring')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'aaaa'
  );
-- Test cases for: Palindrome Number
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'121', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'121'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-121', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-121'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1221', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1221'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1234321', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1234321'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1000021', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1000021'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-101', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Number')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-101'
  );
-- Test cases for: String Compression
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a a b b c c c', '6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('String Compression')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a a b b c c c'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('String Compression')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a b b b b b b b b b b b', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('String Compression')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a b b b b b b b b b b b'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a a a a a', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('String Compression')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a a a a a'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a b c d', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('String Compression')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a b c d'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'o o o p p q', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('String Compression')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'o o o p p q'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'z z z z z z z z z z', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('String Compression')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'z z z z z z z z z z'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'm n n o o o', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('String Compression')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'm n n o o o'
  );
-- Test cases for: Find the First Occurrence in a String
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'sadbutsad\nsad', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the First Occurrence in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'sadbutsad\nsad'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'leetcode\nleeto', '-1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the First Occurrence in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'leetcode\nleeto'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'hello\nll', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the First Occurrence in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'hello\nll'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a\na', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the First Occurrence in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a\na'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'mississippi\nissip', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the First Occurrence in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'mississippi\nissip'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abc\nd', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the First Occurrence in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abc\nd'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'aaa\naa', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the First Occurrence in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'aaa\naa'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abcdef\ndef', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find the First Occurrence in a String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abcdef\ndef'
  );
-- Test cases for: Longest Common Prefix
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'flower flow flight', 'fl', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Prefix')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'flower flow flight'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'dog racecar car', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Prefix')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'dog racecar car'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'interspecies interstellar interstate', 'inters', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Prefix')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'interspecies interstellar interstate'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'throne throne', 'throne', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Prefix')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'throne throne'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a', 'a', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Prefix')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ab a', 'a', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Prefix')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ab a'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'prefix pre prepare', 'pre', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Prefix')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'prefix pre prepare'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'cir car', 'c', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Prefix')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'cir car'
  );
-- Test cases for: Valid Parentheses
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'()', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Parentheses')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'()'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'()[]{}', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Parentheses')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'()[]{}'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'(]', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Parentheses')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'(]'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'([{}])', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Parentheses')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'([{}])'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'(((', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Parentheses')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'((('
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E']', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Parentheses')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E']'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'{[]}', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Parentheses')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'{[]}'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'([)]', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Valid Parentheses')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'([)]'
  );
-- Test cases for: Two Sum II
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 7 11 15\n9', '1 2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 7 11 15\n9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 4\n6', '1 3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 4\n6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 0\n-1', '1 2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 0\n-1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 4 9 56 90\n8', '4 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 4 9 56 90\n8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 25 75\n100', '2 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 25 75\n100'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-10 -5 0 3 7\n-3', '1 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-10 -5 0 3 7\n-3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 7 9\n12', '2 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 7 9\n12'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0 3 4\n0', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Two Sum II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0 3 4\n0'
  );
-- Test cases for: 3Sum
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 0 1 2 -1 -4', '-1 -1 2
-1 0 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('3Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 0 1 2 -1 -4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 1 1', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('3Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0 0', '0 0 0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('3Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 0 1 1 2', '-2 0 2
-2 1 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('3Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 0 1 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 0 1 0', '-1 0 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('3Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 0 1 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-4 -2 -2 -2 0 1 2 2 2 3 3 4 4 6 6', '-4 -2 6
-4 0 4
-4 1 3
-4 2 2
-2 -2 4
-2 0 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('3Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-4 -2 -2 -2 0 1 2 2 2 3 3 4 4 6 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 -2 -1', '', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('3Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 -2 -1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 0 0 2 2', '-2 0 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('3Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 0 0 2 2'
  );
-- Test cases for: Container With Most Water
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 8 6 2 5 4 8 3 7', '49', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Container With Most Water')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 8 6 2 5 4 8 3 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Container With Most Water')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 3 2 1 4', '16', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Container With Most Water')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 3 2 1 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 1', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Container With Most Water')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 4 5 18 17 6', '17', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Container With Most Water')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 4 5 18 17 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 4 3', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Container With Most Water')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 4 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'6 9', '6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Container With Most Water')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'6 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 2 5 25 24 5', '24', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Container With Most Water')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 2 5 25 24 5'
  );
-- Test cases for: Remove Duplicates from Sorted Array
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 2', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Duplicates from Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0 1 1 1 2 2 3 3 4', '5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Duplicates from Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0 1 1 1 2 2 3 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Duplicates from Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Duplicates from Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 1 1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Duplicates from Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-3 -1 0 0 0 3 3', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Duplicates from Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-3 -1 0 0 0 3 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-10 -10', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Duplicates from Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-10 -10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2 2 3 4 4 5', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Duplicates from Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2 2 3 4 4 5'
  );
-- Test cases for: Squares of a Sorted Array
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-4 -1 0 3 10', '0 1 9 16 100', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Squares of a Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-4 -1 0 3 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-7 -3 2 3 11', '4 9 9 49 121', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Squares of a Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-7 -3 2 3 11'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Squares of a Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Squares of a Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '1 4 9 16 25', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Squares of a Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-5 -4 -3 -2 -1', '1 4 9 16 25', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Squares of a Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-5 -4 -3 -2 -1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-5 -3 -1 0 2 4', '0 1 4 9 16 25', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Squares of a Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-5 -3 -1 0 2 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-10 0 10', '0 100 100', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Squares of a Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-10 0 10'
  );
-- Test cases for: Minimum Size Subarray Sum
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7\n2 3 1 2 4 3', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Minimum Size Subarray Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7\n2 3 1 2 4 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n1 4 4', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Minimum Size Subarray Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n1 4 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'11\n1 1 1 1 1 1 1 1', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Minimum Size Subarray Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'11\n1 1 1 1 1 1 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'15\n1 2 3 4 5', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Minimum Size Subarray Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'15\n1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'6\n10 2 3', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Minimum Size Subarray Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'6\n10 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'11\n1 2 3 4 5', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Minimum Size Subarray Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'11\n1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'213\n12 28 83 4 25 26 25 2 25 25 25 12', '8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Minimum Size Subarray Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'213\n12 28 83 4 25 26 25 2 25 25 25 12'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n2 3 1 1 1 1 1', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Minimum Size Subarray Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n2 3 1 1 1 1 1'
  );
-- Test cases for: Permutation in String
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ab\neidbaooo', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Permutation in String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ab\neidbaooo'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ab\neidboaoo', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Permutation in String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ab\neidboaoo'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'adc\ndcda', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Permutation in String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'adc\ndcda'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a\na', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Permutation in String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a\na'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a\nb', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Permutation in String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a\nb'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'hello\nooolleoooleh', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Permutation in String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'hello\nooolleoooleh'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'trinitrophenylmethylnitramine\ndinitrophenylhydrazinetrinitrophenylmethylnitramine', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Permutation in String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'trinitrophenylmethylnitramine\ndinitrophenylhydrazinetrinitrophenylmethylnitramine'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abc\nbbbca', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Permutation in String')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abc\nbbbca'
  );
-- Test cases for: Sliding Window Maximum
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 -1 -3 5 3 6 7\n3', '3 3 5 5 6 7', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sliding Window Maximum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 -1 -3 5 3 6 7\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sliding Window Maximum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 -1\n1', '1 -1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sliding Window Maximum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 -1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'9 11\n2', '11', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sliding Window Maximum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'9 11\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 -2\n2', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sliding Window Maximum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 -2\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 1 2 0 5\n3', '3 3 2 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sliding Window Maximum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 1 2 0 5\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 2 4\n2', '7 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sliding Window Maximum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 2 4\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5 6 7 8\n4', '4 5 6 7 8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sliding Window Maximum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5 6 7 8\n4'
  );
-- Test cases for: Binary Search
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 0 3 5 9 12\n9', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 0 3 5 9 12\n9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 0 3 5 9 12\n2', '-1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 0 3 5 9 12\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n5', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n2', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 7 9\n1', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 7 9\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 7 9\n9', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 7 9\n9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 5\n5', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 5\n5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5 6 7 8 9 10\n6', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5 6 7 8 9 10\n6'
  );
-- Test cases for: Search Insert Position
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 6\n5', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search Insert Position')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 6\n5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 6\n2', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search Insert Position')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 6\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 6\n7', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search Insert Position')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 6\n7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 6\n0', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search Insert Position')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 6\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n0', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search Insert Position')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search Insert Position')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3\n2', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search Insert Position')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 4 6 8 10\n9', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search Insert Position')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 4 6 8 10\n9'
  );
-- Test cases for: Search in Rotated Sorted Array
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 5 6 7 0 1 2\n0', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 5 6 7 0 1 2\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 5 6 7 0 1 2\n3', '-1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 5 6 7 0 1 2\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n0', '-1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1\n1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 1 3\n5', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 1 3\n5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 5 6 7 8 1 2 3\n8', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 5 6 7 8 1 2 3\n8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'6 7 1 2 3 4 5\n6', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Search in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'6 7 1 2 3 4 5\n6'
  );
-- Test cases for: Find Minimum in Rotated Sorted Array
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4 5 1 2', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Minimum in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4 5 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 5 6 7 0 1 2', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Minimum in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 5 6 7 0 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'11 13 15 17', '11', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Minimum in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'11 13 15 17'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Minimum in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Minimum in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1 2', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Minimum in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 1 2 3 4', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Minimum in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 1 2 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 4 5 1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Minimum in Rotated Sorted Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 4 5 1'
  );
-- Test cases for: First and Last Position of Element
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 7 7 8 8 10\n8', '3 4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('First and Last Position of Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 7 7 8 8 10\n8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 7 7 8 8 10\n6', '-1 -1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('First and Last Position of Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 7 7 8 8 10\n6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'\n0', '-1 -1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('First and Last Position of Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('First and Last Position of Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2\n2', '0 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('First and Last Position of Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 5 5 5 7 9\n5', '2 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('First and Last Position of Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 5 5 5 7 9\n5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n1', '0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('First and Last Position of Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n5', '4 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('First and Last Position of Element')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n5'
  );
-- Test cases for: Sqrt(x)
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sqrt(x)')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'8', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sqrt(x)')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sqrt(x)')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sqrt(x)')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'16', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sqrt(x)')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'16'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2147395599', '46339', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sqrt(x)')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2147395599'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'25', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sqrt(x)')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'25'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'99', '9', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Sqrt(x)')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'99'
  );
-- Test cases for: Koko Eating Bananas
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 6 7 11\n8', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Koko Eating Bananas')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 6 7 11\n8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'30 11 23 4 20\n5', '30', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Koko Eating Bananas')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'30 11 23 4 20\n5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'30 11 23 4 20\n6', '23', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Koko Eating Bananas')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'30 11 23 4 20\n6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'312884470\n312884469', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Koko Eating Bananas')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'312884470\n312884469'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10\n10', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Koko Eating Bananas')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10\n10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3 3\n3', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Koko Eating Bananas')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3 3\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 1 1\n4', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Koko Eating Bananas')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 1 1\n4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1000000000\n2', '500000000', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Koko Eating Bananas')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1000000000\n2'
  );
-- Test cases for: Median of Two Sorted Arrays
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3\n2', '2.0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Median of Two Sorted Arrays')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n3 4', '2.5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Median of Two Sorted Arrays')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0\n0 0', '0.0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Median of Two Sorted Arrays')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0\n0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'\n1', '1.0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Median of Two Sorted Arrays')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n', '2.0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Median of Two Sorted Arrays')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5\n2 4 6', '3.5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Median of Two Sorted Arrays')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5\n2 4 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n6 7 8 9 10', '5.5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Median of Two Sorted Arrays')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n6 7 8 9 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n1 2 3', '2.0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Median of Two Sorted Arrays')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n1 2 3'
  );
-- Test cases for: Reverse Linked List
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '5 4 3 2 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '2 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'42', '42', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'42'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 2 1', '1 2 2 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 7 9', '9 7 5 3 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 7 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20', '20 10', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 -2 -3', '-3 -2 -1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reverse Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 -2 -3'
  );
-- Test cases for: Merge Two Sorted Lists
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 4\n1 3 4', '1 1 2 3 4 4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Two Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 4\n1 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'\n', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Two Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'\n0', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Two Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n1 2 3', '1 2 3 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Two Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5\n2 4 6', '1 2 3 4 5 6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Two Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5\n2 4 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n1', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Two Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-3 -1\n-2 0', '-3 -2 -1 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Two Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-3 -1\n-2 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\n1 1', '1 1 1 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Two Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\n1 1'
  );
-- Test cases for: Linked List Cycle
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 2 0 -4\n1', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Linked List Cycle')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 2 0 -4\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n0', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Linked List Cycle')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n-1', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Linked List Cycle')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n-1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'\n-1', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Linked List Cycle')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'\n-1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n-1', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Linked List Cycle')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n-1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n2', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Linked List Cycle')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n-1', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Linked List Cycle')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n-1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3\n0', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Linked List Cycle')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3\n0'
  );
-- Test cases for: Remove Nth Node from End
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n2', '1 2 3 5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Nth Node from End')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Nth Node from End')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Nth Node from End')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Nth Node from End')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n5', '2 3 4 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Nth Node from End')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n1', '1 2 3 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Nth Node from End')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20 30\n2', '10 30', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Nth Node from End')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20 30\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 8 9\n3', '8 9', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Remove Nth Node from End')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 8 9\n3'
  );
-- Test cases for: Middle of the Linked List
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '3 4 5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Middle of the Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5 6', '4 5 6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Middle of the Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Middle of the Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Middle of the Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', '2 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Middle of the Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 8 9 10', '9 10', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Middle of the Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 8 9 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20 30 40 50', '30 40 50', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Middle of the Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20 30 40 50'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 4 3 2 1 0', '2 1 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Middle of the Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 4 3 2 1 0'
  );
-- Test cases for: Palindrome Linked List
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 2 1', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 2 1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 3 2 1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 3 2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 2 1', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 0', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 0 1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Palindrome Linked List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 0 1'
  );
-- Test cases for: Add Two Numbers
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 4 3\n5 6 4', '7 0 8', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Add Two Numbers')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 4 3\n5 6 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0\n0', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Add Two Numbers')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'9 9 9 9 9 9 9\n9 9 9 9', '8 9 9 9 0 0 0 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Add Two Numbers')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'9 9 9 9 9 9 9\n9 9 9 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n5', '0 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Add Two Numbers')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 8\n0', '1 8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Add Two Numbers')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 8\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'9 8\n1', '0 9', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Add Two Numbers')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'9 8\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n9 9', '0 0 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Add Two Numbers')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n9 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 7\n9 2', '2 0 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Add Two Numbers')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 7\n9 2'
  );
-- Test cases for: Intersection of Two Linked Lists
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 1 8 4 5\n5 6 1 8 4 5\n2 3', '8', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Intersection of Two Linked Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 1 8 4 5\n5 6 1 8 4 5\n2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 9 1 2 4\n3 2 4\n3 1', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Intersection of Two Linked Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 9 1 2 4\n3 2 4\n3 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 6 4\n1 5\n-1 -1', 'No intersection', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Intersection of Two Linked Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 6 4\n1 5\n-1 -1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n3 4\n-1 -1', 'No intersection', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Intersection of Two Linked Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n3 4\n-1 -1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3\n2 3\n0 1', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Intersection of Two Linked Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3\n2 3\n0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 7 9\n2 4 7 9\n3 2', '7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Intersection of Two Linked Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 7 9\n2 4 7 9\n3 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20 30\n5 10 20 30\n0 1', '10', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Intersection of Two Linked Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20 30\n5 10 20 30\n0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 8 9\n1 2 3\n-1 -1', 'No intersection', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Intersection of Two Linked Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 8 9\n1 2 3\n-1 -1'
  );
-- Test cases for: Rotate List
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5\n2', '4 5 1 2 3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotate List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 1 2\n4', '2 0 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotate List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 1 2\n4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'\n0', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotate List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n99', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotate List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n99'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n1', '2 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotate List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n2', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotate List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3\n3', '1 2 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotate List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4\n5', '4 1 2 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotate List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4\n5'
  );
-- Test cases for: Reorder List
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4', '1 4 2 3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reorder List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '1 5 2 4 3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reorder List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reorder List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reorder List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', '1 3 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reorder List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 20 30 40 50 60', '10 60 20 50 30 40', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reorder List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 20 30 40 50 60'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 2 2', '1 2 1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reorder List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 2 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 4 3 2 1', '5 1 4 2 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Reorder List')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 4 3 2 1'
  );
-- Test cases for: Implement Stack Using Queues
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, push 2, top, pop, empty', '2 2 False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Stack Using Queues')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, push 2, top, pop, empty'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, empty', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Stack Using Queues')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, empty'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 10, push 20, top', '20', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Stack Using Queues')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 10, push 20, top'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, push 2, push 3, top, pop, top', '3 3 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Stack Using Queues')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, push 2, push 3, top, pop, top'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 5, pop, empty', '5 True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Stack Using Queues')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 5, pop, empty'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 7, push 8, pop, top', '8 7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Stack Using Queues')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 7, push 8, pop, top'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, push 2, push 3, pop, pop, pop', '3 2 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Stack Using Queues')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, push 2, push 3, pop, pop, pop'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 4, top, pop', '4 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Stack Using Queues')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 4, top, pop'
  );
-- Test cases for: Implement Queue Using Stacks
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, push 2, peek, pop, empty', '1 1 False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Queue Using Stacks')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, push 2, peek, pop, empty'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, empty', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Queue Using Stacks')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, empty'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 10, push 20, peek', '10', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Queue Using Stacks')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 10, push 20, peek'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, push 2, push 3, peek, pop, peek', '1 1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Queue Using Stacks')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, push 2, push 3, peek, pop, peek'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 5, pop, empty', '5 True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Queue Using Stacks')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 5, pop, empty'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 7, push 8, pop, peek', '7 8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Queue Using Stacks')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 7, push 8, pop, peek'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, push 2, push 3, pop, pop, pop', '1 2 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Queue Using Stacks')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, push 2, push 3, pop, pop, pop'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 4, peek, pop', '4 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Implement Queue Using Stacks')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 4, peek, pop'
  );
-- Test cases for: Min Stack
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push -2, push 0, push -3, getMin, pop, top, getMin', '-3 0 -2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Min Stack')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push -2, push 0, push -3, getMin, pop, top, getMin'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, push 2, getMin', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Min Stack')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, push 2, getMin'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 5, top, getMin', '5 5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Min Stack')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 5, top, getMin'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 2, push 0, push 3, push 0, getMin, pop, getMin, pop, getMin, pop, getMin', '0 0 0 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Min Stack')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 2, push 0, push 3, push 0, getMin, pop, getMin, pop, getMin, pop, getMin'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 10, push 20, push 5, getMin, pop, getMin', '5 10', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Min Stack')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 10, push 20, push 5, getMin, pop, getMin'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push -1, top, getMin', '-1 -1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Min Stack')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push -1, top, getMin'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 7, push 3, push 8, getMin, pop, getMin', '3 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Min Stack')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 7, push 3, push 8, getMin, pop, getMin'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'push 1, push -1, push -1, pop, getMin', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Min Stack')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'push 1, push -1, push -1, pop, getMin'
  );
-- Test cases for: Daily Temperatures
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'73 74 75 71 69 72 76 73', '1 1 4 2 1 1 0 0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Daily Temperatures')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'73 74 75 71 69 72 76 73'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'30 40 50 60', '1 1 1 0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Daily Temperatures')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'30 40 50 60'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'30 60 90', '1 1 0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Daily Temperatures')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'30 60 90'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'89 62 70 58 47 47 46 76 100 70', '8 1 5 4 3 2 1 1 0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Daily Temperatures')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'89 62 70 58 47 47 46 76 100 70'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'55 50 45', '0 0 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Daily Temperatures')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'55 50 45'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'50', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Daily Temperatures')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'50'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'40 40 40 50', '3 2 1 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Daily Temperatures')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'40 40 40 50'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'70 71 70 72', '1 2 1 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Daily Temperatures')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'70 71 70 72'
  );
-- Test cases for: Next Greater Element I
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 1 2\n1 3 4 2', '-1 3 -1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Next Greater Element I')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 1 2\n1 3 4 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 4\n1 2 3 4', '3 -1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Next Greater Element I')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 4\n1 2 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5 2 4\n6 5 4 3 2 1 7', '7 7 7 7 7', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Next Greater Element I')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5 2 4\n6 5 4 3 2 1 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1 2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Next Greater Element I')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n2 1', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Next Greater Element I')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n2 1', '-1 -1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Next Greater Element I')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1\n2 3 5 1 0 4', '5 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Next Greater Element I')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1\n2 3 5 1 0 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 2\n1 2 3 4 5', '5 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Next Greater Element I')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 2\n1 2 3 4 5'
  );
-- Test cases for: Evaluate Reverse Polish Notation
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 + 3 *', '9', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Evaluate Reverse Polish Notation')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 + 3 *'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 13 5 / +', '6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Evaluate Reverse Polish Notation')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 13 5 / +'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 6 9 3 + -11 * / * 17 + 5 +', '22', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Evaluate Reverse Polish Notation')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 6 9 3 + -11 * / * 17 + 5 +'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Evaluate Reverse Polish Notation')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4 -', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Evaluate Reverse Polish Notation')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4 -'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 2 * 3 +', '13', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Evaluate Reverse Polish Notation')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 2 * 3 +'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'15 7 1 1 + - / 3 * 2 1 1 + + -', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Evaluate Reverse Polish Notation')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'15 7 1 1 + - / 3 * 2 1 1 + + -'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 3 /', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Evaluate Reverse Polish Notation')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 3 /'
  );
-- Test cases for: Largest Rectangle in Histogram
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 5 6 2 3', '10', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Largest Rectangle in Histogram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 5 6 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 4', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Largest Rectangle in Histogram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Largest Rectangle in Histogram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 9', '9', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Largest Rectangle in Histogram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 2', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Largest Rectangle in Histogram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 4 1 2', '8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Largest Rectangle in Histogram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 4 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '9', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Largest Rectangle in Histogram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2 2 2', '8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Largest Rectangle in Histogram')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2 2 2'
  );
-- Test cases for: Simplify Path
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'/home/', '/home', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Simplify Path')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'/home/'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'/../', '/', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Simplify Path')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'/../'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'/home//foo/', '/home/foo', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Simplify Path')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'/home//foo/'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'/a/./b/../../c/', '/c', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Simplify Path')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'/a/./b/../../c/'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'/a/../../b/../c//.//', '/c', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Simplify Path')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'/a/../../b/../c//.//'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'/a//b////c/d//././/..', '/a/b/c', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Simplify Path')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'/a//b////c/d//././/..'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'/...', '/...', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Simplify Path')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'/...'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'/', '/', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Simplify Path')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'/'
  );
-- Test cases for: Maximum Depth of Binary Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 9 20 null null 15 7', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Depth of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 9 20 null null 15 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 null 2', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Depth of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 null 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Depth of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Depth of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Depth of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 null 3 null 4', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Depth of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 null 3 null 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 null null 4 5', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Depth of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 null null 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 null null null 5', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Maximum Depth of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 null null null 5'
  );
-- Test cases for: Invert Binary Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 2 7 1 3 6 9', '4 7 2 9 6 3 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Invert Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 2 7 1 3 6 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 3', '2 3 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Invert Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Invert Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Invert Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '1 null 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Invert Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 null 2', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Invert Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 null 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1 4 null 2', '3 4 1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Invert Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1 4 null 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 3 8 1 4 7 9', '5 8 3 9 7 4 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Invert Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 3 8 1 4 7 9'
  );
-- Test cases for: Same Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3\n1 2 3', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Same Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3\n1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n1 null 2', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Same Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n1 null 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 1\n1 1 2', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Same Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 1\n1 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'\n', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Same Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Same Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n1 2', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Same Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 2 7\n4 2 8', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Same Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 2 7\n4 2 8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 null\n1 null 2', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Same Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 null\n1 null 2'
  );
-- Test cases for: Subtree of Another Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4 5 1 2\n4 1 2', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subtree of Another Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4 5 1 2\n4 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4 5 1 2 null null null null 0\n4 1 2', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subtree of Another Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4 5 1 2 null null null null 0\n4 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\n1', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subtree of Another Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subtree of Another Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3\n2', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subtree of Another Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3\n3', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subtree of Another Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3\n4', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subtree of Another Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3\n4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4 5 1 null 2\n4 1 2', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subtree of Another Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4 5 1 null 2\n4 1 2'
  );
-- Test cases for: Binary Tree Level Order Traversal
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 9 20 null null 15 7', '3
9 20
15 7', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Level Order Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 9 20 null null 15 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Level Order Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Level Order Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '1
2 3
4 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Level Order Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 null 2 null 3', '1
2
3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Level Order Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 null 2 null 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 null 3 null', '1
2
3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Level Order Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 null 3 null'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 2 7 1 3 6 9', '4
2 7
1 3 6 9', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Level Order Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 2 7 1 3 6 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 null null 5', '1
2 3
4 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Level Order Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 null null 5'
  );
-- Test cases for: Diameter of Binary Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Diameter of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Diameter of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Diameter of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Diameter of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 null 1', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Diameter of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 null 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 -7 -3 null null -9 -3 9 -7 -4 null 6 null -6 -6 null null 0 6 5 null 9 null null -1 -4 null null null -2', '8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Diameter of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 -7 -3 null null -9 -3 9 -7 -4 null 6 null -6 -6 null null 0 6 5 null 9 null null -1 -4 null null null -2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 null 3 null 4', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Diameter of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 null 3 null 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 null null 5', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Diameter of Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 null null 5'
  );
-- Test cases for: Balanced Binary Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 9 20 null null 15 7', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Balanced Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 9 20 null null 15 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 2 3 3 null null 4 4', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Balanced Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 2 3 3 null null 4 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Balanced Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Balanced Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Balanced Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Balanced Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 null 3 null', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Balanced Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 null 3 null'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 2 3 null null 3 4 null null 4', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Balanced Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 2 3 null null 3 4 null null 4'
  );
-- Test cases for: Lowest Common Ancestor of a Binary Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 5 1 6 2 0 8 null null 7 4\n5\n1', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Lowest Common Ancestor of a Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 5 1 6 2 0 8 null null 7 4\n5\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 5 1 6 2 0 8 null null 7 4\n5\n4', '5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Lowest Common Ancestor of a Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 5 1 6 2 0 8 null null 7 4\n5\n4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n1\n2', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Lowest Common Ancestor of a Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n1\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3\n2\n3', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Lowest Common Ancestor of a Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3\n2\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'6 2 8 0 4 7 9 null null 3 5\n2\n8', '6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Lowest Common Ancestor of a Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'6 2 8 0 4 7 9 null null 3 5\n2\n8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'6 2 8 0 4 7 9 null null 3 5\n2\n4', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Lowest Common Ancestor of a Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'6 2 8 0 4 7 9 null null 3 5\n2\n4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 3\n1\n3', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Lowest Common Ancestor of a Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 3\n1\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 3 6 2 4 null null 1\n1\n4', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Lowest Common Ancestor of a Binary Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 3 6 2 4 null null 1\n1\n4'
  );
-- Test cases for: Validate Binary Search Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 3', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Validate Binary Search Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 1 4 null null 3 6', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Validate Binary Search Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 1 4 null null 3 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Validate Binary Search Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2 2', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Validate Binary Search Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 4 6 null null 3 7', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Validate Binary Search Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 4 6 null null 3 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 5 15 null null 6 20', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Validate Binary Search Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 5 15 null null 6 20'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2147483647', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Validate Binary Search Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2147483647'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1 5 0 2 4 6', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Validate Binary Search Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1 5 0 2 4 6'
  );
-- Test cases for: Kth Smallest Element in a BST
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1 4 null 2\n1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Smallest Element in a BST')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1 4 null 2\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 3 6 2 4 null null 1\n3', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Smallest Element in a BST')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 3 6 2 4 null null 1\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 3\n2', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Smallest Element in a BST')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 3\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Smallest Element in a BST')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 2 6 1 3 5 7\n4', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Smallest Element in a BST')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 2 6 1 3 5 7\n4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 2 6 1 3 5 7\n7', '7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Smallest Element in a BST')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 2 6 1 3 5 7\n7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1 4 null 2\n3', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Smallest Element in a BST')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1 4 null 2\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 5 15\n1', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Smallest Element in a BST')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 5 15\n1'
  );
-- Test cases for: Construct Binary Tree from Traversal
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 9 20 15 7\n9 3 15 20 7', '3 9 20 null null 15 7', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Construct Binary Tree from Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 9 20 15 7\n9 3 15 20 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1\n-1', '-1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Construct Binary Tree from Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1\n-1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3\n2 1 3', '1 2 3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Construct Binary Tree from Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3\n2 1 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n2 1', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Construct Binary Tree from Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n2 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n1 2', '1 null 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Construct Binary Tree from Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 4 5 3 6 7\n4 2 5 1 6 3 7', '1 2 3 4 5 6 7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Construct Binary Tree from Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 4 5 3 6 7\n4 2 5 1 6 3 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 3\n1 2 3', '2 1 3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Construct Binary Tree from Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 3\n1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 4 3 2 1\n1 2 3 4 5', '5 4 null 3 null 2 null 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Construct Binary Tree from Traversal')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 4 3 2 1\n1 2 3 4 5'
  );
-- Test cases for: Binary Tree Right Side View
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 null 5 null 4', '1 3 4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Right Side View')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 null 5 null 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 null 3', '1 3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Right Side View')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 null 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Right Side View')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Right Side View')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4', '1 3 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Right Side View')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5 6 7', '1 3 7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Right Side View')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5 6 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'42', '42', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Right Side View')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'42'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 null 3 null 4', '1 2 3 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Binary Tree Right Side View')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 null 3 null 4'
  );
-- Test cases for: Kth Largest Element in an Array
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 2 1 5 6 4\n2', '5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Largest Element in an Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 2 1 5 6 4\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 2 3 1 2 4 5 5 6\n4', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Largest Element in an Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 2 3 1 2 4 5 5 6\n4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Largest Element in an Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 10 4 3 20 15\n3', '10', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Largest Element in an Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 10 4 3 20 15\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 10 4 3 20 15\n4', '7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Largest Element in an Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 10 4 3 20 15\n4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1\n1', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Largest Element in an Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 -1\n2', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Largest Element in an Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 -1\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'99 99\n1', '99', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Kth Largest Element in an Array')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'99 99\n1'
  );
-- Test cases for: Last Stone Weight
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 7 4 1 8 1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Last Stone Weight')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 7 4 1 8 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Last Stone Weight')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Last Stone Weight')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 7 2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Last Stone Weight')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 7 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 4 2 10', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Last Stone Weight')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 4 2 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Last Stone Weight')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'9 3 5 7 3', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Last Stone Weight')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'9 3 5 7 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'8 8 8 8', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Last Stone Weight')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'8 8 8 8'
  );
-- Test cases for: Find Median from Data Stream
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'add 1, add 2, find, add 3, find', '1.5 2.0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Median from Data Stream')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'add 1, add 2, find, add 3, find'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'add 2, find', '2.0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Median from Data Stream')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'add 2, find'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'add 6, add 10, add 2, find', '6.0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Median from Data Stream')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'add 6, add 10, add 2, find'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'add -1, find, add -2, find, add -3, find', '-1.0 -1.5 -2.0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Median from Data Stream')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'add -1, find, add -2, find, add -3, find'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'add 5, add 15, add 1, add 3, find', '4.0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Median from Data Stream')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'add 5, add 15, add 1, add 3, find'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'add 1, add 2, add 3, add 4, add 5, find', '3.0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Median from Data Stream')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'add 1, add 2, add 3, add 4, add 5, find'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'add 0, add 0, find', '0.0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Median from Data Stream')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'add 0, add 0, find'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'add 100, find, add 200, find', '100.0 150.0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Find Median from Data Stream')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'add 100, find, add 200, find'
  );
-- Test cases for: Merge K Sorted Lists
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 4 5\n1 3 4\n2 6', '1 1 2 3 4 4 5 6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge K Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 4 5\n1 3 4\n2 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge K Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E''
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'\n', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge K Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n0', '0 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge K Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-2 -1\n-3 0 1\n2', '-3 -2 -1 0 1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge K Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-2 -1\n-3 0 1\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 5\n2 4 6', '1 2 3 4 5 6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge K Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 5\n2 4 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 10 15', '5 10 15', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge K Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 10 15'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n1 2\n1 2', '1 1 1 2 2 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge K Sorted Lists')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n1 2\n1 2'
  );
-- Test cases for: Task Scheduler
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A A A B B B\n2', '8', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Task Scheduler')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A A A B B B\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A A A B B B\n0', '6', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Task Scheduler')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A A A B B B\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A A A A A A B C D E F G\n2', '16', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Task Scheduler')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A A A A A A B C D E F G\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A B C D E\n2', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Task Scheduler')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A B C D E\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A A B B\n2', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Task Scheduler')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A A B B\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A\n3', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Task Scheduler')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A A A B B B C C C D D E\n2', '12', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Task Scheduler')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A A A B B B C C C D D E\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'A B C A B C\n3', '7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Task Scheduler')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'A B C A B C\n3'
  );
-- Test cases for: Number of Islands
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Islands')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Islands')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\n1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Islands')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\n0', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Islands')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3\n1 0 1\n0 1 0\n1 0 1', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Islands')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3\n1 0 1\n0 1 0\n1 0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2\n1 1\n1 1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Islands')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2\n1 1\n1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3\n1 1 1\n0 0 0\n1 1 1', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Islands')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3\n1 1 1\n0 0 0\n1 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 4\n1 0 1 0', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Islands')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 4\n1 0 1 0'
  );
-- Test cases for: Clone Graph
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n2 4\n1 3\n2 4\n1 3', '[[2,4],[1,3],[2,4],[1,3]]', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Clone Graph')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n2 4\n1 3\n2 4\n1 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n', '[[]]', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Clone Graph')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '[]', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Clone Graph')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n2\n1', '[[2],[1]]', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Clone Graph')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n2\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3\n2 3\n1 3\n1 2', '[[2,3],[1,3],[1,2]]', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Clone Graph')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3\n2 3\n1 3\n1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n2\n1 3\n2 4\n3', '[[2],[1,3],[2,4],[3]]', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Clone Graph')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n2\n1 3\n2 4\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n2 5\n1 3\n2 4\n3 5\n1 4', '[[2,5],[1,3],[2,4],[3,5],[1,4]]', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Clone Graph')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n2 5\n1 3\n2 4\n3 5\n1 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3\n2\n1 3\n2', '[[2],[1,3],[2]]', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Clone Graph')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3\n2\n1 3\n2'
  );
-- Test cases for: Course Schedule
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n1 0', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Course Schedule')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n1 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n1 0\n0 1', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Course Schedule')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n1 0\n0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3\n0 1\n1 2', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Course Schedule')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3\n0 1\n1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Course Schedule')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3\n0 1\n1 2\n2 0', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Course Schedule')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3\n0 1\n1 2\n2 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n1 0\n2 0\n3 1\n3 2', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Course Schedule')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n1 0\n2 0\n3 1\n3 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n2 0\n1 0\n3 1\n3 2\n1 3', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Course Schedule')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n2 0\n1 0\n3 1\n3 2\n1 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n1 0\n2 1\n3 2\n4 3', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Course Schedule')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n1 0\n2 1\n3 2\n4 3'
  );
-- Test cases for: Rotting Oranges
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3\n2 1 1\n1 1 0\n0 1 1', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotting Oranges')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3\n2 1 1\n1 1 0\n0 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3\n2 1 1\n0 1 1\n1 0 1', '-1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotting Oranges')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3\n2 1 1\n0 1 1\n1 0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n0 2', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotting Oranges')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n0 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\n1', '-1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotting Oranges')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\n2', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotting Oranges')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2\n2 1\n1 1', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotting Oranges')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2\n2 1\n1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3\n2 1 1', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotting Oranges')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3\n2 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3\n2 1 1\n1 1 2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Rotting Oranges')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3\n2 1 1\n1 1 2'
  );
-- Test cases for: Pacific Atlantic Water Flow
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 5\n1 2 2 3 5\n3 2 3 4 4\n2 4 5 3 1\n6 7 1 4 5\n5 1 1 2 4', '0 4
1 3
1 4
2 2
3 0
3 1
4 0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Pacific Atlantic Water Flow')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 5\n1 2 2 3 5\n3 2 3 4 4\n2 4 5 3 1\n6 7 1 4 5\n5 1 1 2 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\n1', '0 0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Pacific Atlantic Water Flow')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2\n1 1\n1 1', '0 0
0 1
1 0
1 1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Pacific Atlantic Water Flow')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2\n1 1\n1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3\n1 2 3', '0 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Pacific Atlantic Water Flow')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3\n1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 1\n1\n2\n3', '2 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Pacific Atlantic Water Flow')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 1\n1\n2\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2\n2 1\n1 2', '0 0
0 1
1 0
1 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Pacific Atlantic Water Flow')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2\n2 1\n1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3\n10 10 10\n10 1 10\n10 10 10', '0 0
0 1
0 2
1 0
1 2
2 0
2 1
2 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Pacific Atlantic Water Flow')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3\n10 10 10\n10 1 10\n10 10 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3\n1 2 1\n3 2 3', '0 1
1 0
1 1
1 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Pacific Atlantic Water Flow')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3\n1 2 1\n3 2 3'
  );
-- Test cases for: Graph Valid Tree
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n0 1\n0 2\n0 3\n1 4', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Graph Valid Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n0 1\n0 2\n0 3\n1 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n0 1\n1 2\n2 3\n1 3\n1 4', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Graph Valid Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n0 1\n1 2\n2 3\n1 3\n1 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Graph Valid Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Graph Valid Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n0 1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Graph Valid Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n0 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n0 1\n2 3', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Graph Valid Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n0 1\n2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3\n0 1\n1 2\n2 0', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Graph Valid Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3\n0 1\n1 2\n2 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n0 1\n1 2\n2 3', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Graph Valid Tree')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n0 1\n1 2\n2 3'
  );
-- Test cases for: Number of Connected Components
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n0 1\n1 2\n3 4', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Connected Components')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n0 1\n1 2\n3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n0 1\n1 2\n2 3\n3 4', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Connected Components')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n0 1\n1 2\n2 3\n3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5\n', '5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Connected Components')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Connected Components')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n0 1\n2 3', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Connected Components')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n0 1\n2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4\n0 1\n1 2\n0 2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Connected Components')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4\n0 1\n1 2\n0 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3\n0 1\n1 2\n0 2', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Connected Components')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3\n0 1\n1 2\n0 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'6\n0 1\n1 2\n3 4\n4 5', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Number of Connected Components')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'6\n0 1\n1 2\n3 4\n4 5'
  );
-- Test cases for: Climbing Stairs
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Climbing Stairs')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Climbing Stairs')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Climbing Stairs')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Climbing Stairs')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5', '8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Climbing Stairs')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10', '89', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Climbing Stairs')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'20', '10946', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Climbing Stairs')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'20'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'35', '14930352', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Climbing Stairs')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'35'
  );
-- Test cases for: House Robber
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 1', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 7 9 3 1', '12', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 7 9 3 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 1 1 2', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 1 1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 3 4 11 2', '16', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 3 4 11 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 2 3 15', '25', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 2 3 15'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'100 1 1 100', '200', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'100 1 1 100'
  );
-- Test cases for: House Robber II
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 2', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 1', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'200 3 140 20 10', '340', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'200 3 140 20 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 1 3 100', '103', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 1 3 100'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 1 2 6', '7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('House Robber II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 1 2 6'
  );
-- Test cases for: Coin Change
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 5\n11', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Coin Change')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 5\n11'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n3', '-1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Coin Change')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n0', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Coin Change')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Coin Change')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n2', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Coin Change')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 5 10 1\n27', '4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Coin Change')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 5 10 1\n27'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'186 419 83 408\n6249', '20', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Coin Change')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'186 419 83 408\n6249'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 7 405 436\n8839', '25', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Coin Change')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 7 405 436\n8839'
  );
-- Test cases for: Longest Increasing Subsequence
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 9 2 5 3 7 101 18', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Increasing Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 9 2 5 3 7 101 18'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 1 0 3 2 3', '4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Increasing Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 1 0 3 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 7 7 7 7 7 7', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Increasing Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 7 7 7 7 7 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 6 7 9 4 10 5 6', '6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Increasing Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 6 7 9 4 10 5 6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 10 4 3 8 9', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Increasing Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 10 4 3 8 9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Increasing Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4 5', '5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Increasing Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 4 3 2 1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Increasing Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 4 3 2 1'
  );
-- Test cases for: Longest Common Subsequence
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abcde\nace', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abcde\nace'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abc\nabc', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abc\nabc'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'abc\ndef', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'abc\ndef'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'bsbininm\njmjkbkjkv', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'bsbininm\njmjkbkjkv'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'oxcp\npxocp', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'oxcp\npxocp'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'ezupkr\nubmkra', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'ezupkr\nubmkra'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a\na', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a\na'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'longest\nsubsequence', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Longest Common Subsequence')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'longest\nsubsequence'
  );
-- Test cases for: Word Break
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'leetcode\nleet code', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Break')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'leetcode\nleet code'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'applepenapple\napple pen', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Break')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'applepenapple\napple pen'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'catsandog\ncats dog sand and cat', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Break')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'catsandog\ncats dog sand and cat'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a\na', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Break')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a\na'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'a\nb', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Break')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'a\nb'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'cars\ncar ca rs', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Break')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'cars\ncar ca rs'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'cbca\nbc ca', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Break')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'cbca\nbc ca'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'bb\na b bbb', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Break')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'bb\na b bbb'
  );
-- Test cases for: Unique Paths
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 7', '28', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Unique Paths')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 2', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Unique Paths')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1', '1', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Unique Paths')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 3', '28', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Unique Paths')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 3', '6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Unique Paths')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 10', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Unique Paths')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 1', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Unique Paths')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 10', '48620', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Unique Paths')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 10'
  );
-- Test cases for: Decode Ways
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'12', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Decode Ways')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'12'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'226', '3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Decode Ways')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'226'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'06', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Decode Ways')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'06'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Decode Ways')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Decode Ways')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'27', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Decode Ways')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'27'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'11106', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Decode Ways')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'11106'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2101', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Decode Ways')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2101'
  );
-- Test cases for: Partition Equal Subset Sum
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 5 11 5', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Partition Equal Subset Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 5 11 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 5', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Partition Equal Subset Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Partition Equal Subset Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2 3 5', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Partition Equal Subset Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2 3 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 5', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Partition Equal Subset Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3 4 4', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Partition Equal Subset Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3 4 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2 2 2', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Partition Equal Subset Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2 2 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'100', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Partition Equal Subset Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'100'
  );
-- Test cases for: Jump Game
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 1 1 4', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 1 1 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 2 1 0 4', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 2 1 0 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 0', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 5 0 0', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 5 0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 0 1 0', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 0 1 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 1 1', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0 2 3', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0 2 3'
  );
-- Test cases for: Jump Game II
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 1 1 4', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 1 1 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 0 1 4', '2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 0 1 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1 1 1', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 1 1 1', '3', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 1 1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'10 9 8 7 6 5 4 3 2 1 1 0', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'10 9 8 7 6 5 4 3 2 1 1 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 0 9 6 9 6 1 7 9 0 1 2 9 0 3', '2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Jump Game II')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 0 9 6 9 6 1 7 9 0 1 2 9 0 3'
  );
-- Test cases for: Merge Intervals
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3\n2 6\n8 10\n15 18', '1 6
8 10
15 18', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Intervals')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3\n2 6\n8 10\n15 18'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 4\n4 5', '1 5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Intervals')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 4\n4 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 4\n0 4', '0 4', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Intervals')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 4\n0 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 4\n2 3', '1 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Intervals')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 4\n2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 4\n0 2\n3 5', '0 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Intervals')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 4\n0 2\n3 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3\n4 5\n6 7\n8 9\n1 10', '1 10', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Intervals')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3\n4 5\n6 7\n8 9\n1 10'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 4\n0 0', '0 0
1 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Intervals')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 4\n0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3\n2 2\n3 3\n1 3\n5 7\n2 2\n4 6', '1 3
4 7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Merge Intervals')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3\n2 2\n3 3\n1 3\n5 7\n2 2\n4 6'
  );
-- Test cases for: Insert Interval
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 3\n6 9\n---\n2 5', '1 5
6 9', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Insert Interval')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 3\n6 9\n---\n2 5'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2\n3 5\n6 7\n8 10\n12 16\n---\n4 8', '1 2
3 10
12 16', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Insert Interval')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2\n3 5\n6 7\n8 10\n12 16\n---\n4 8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'---\n5 7', '5 7', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Insert Interval')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'---\n5 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 5\n---\n2 3', '1 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Insert Interval')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 5\n---\n2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 5\n---\n2 7', '1 7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Insert Interval')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 5\n---\n2 7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 5\n---\n6 8', '1 5
6 8', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Insert Interval')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 5\n---\n6 8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 5\n---\n0 0', '0 0
1 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Insert Interval')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 5\n---\n0 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 5\n12 15\n---\n6 6', '3 5
6 6
12 15', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Insert Interval')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 5\n12 15\n---\n6 6'
  );
-- Test cases for: Subsets
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3', '
1
2
1 2
3
1 3
2 3
1 2 3', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subsets')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'0', '
0', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subsets')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2', '
1
2
1 2', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subsets')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'9', '
9', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subsets')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'9'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'4 1 0', '
4
1
4 1
0
4 0
1 0
4 1 0', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subsets')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'4 1 0'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'-1 1', '
-1
1
-1 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subsets')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'-1 1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 2 3 4', '
1
2
1 2
3
1 3
2 3
1 2 3
4
1 4
2 4
1 2 4
3 4
1 3 4
2 3 4
1 2 3 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subsets')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 2 3 4'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'5 6', '
5
6
5 6', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Subsets')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'5 6'
  );
-- Test cases for: Combination Sum
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 6 7\n7', '2 2 3
7', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Combination Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 6 7\n7'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 3 5\n8', '2 2 2 2
2 3 3
3 5', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Combination Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 3 5\n8'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2\n1', '', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Combination Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2\n1'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1\n3', '1 1 1', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Combination Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1\n3'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 4\n6', '2 2 2
2 4', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Combination Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 4\n6'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 5\n11', '3 3 5', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Combination Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 5\n11'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'7 3 2\n18', '2 2 2 2 2 2 2 2 2
2 2 2 2 2 2 3 3
2 2 2 2 3 7
2 2 2 3 3 3 3
2 2 7 7
2 3 3 3 7
3 3 3 3 3 3
7 7 2 2', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Combination Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'7 3 2\n18'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'8 7 4 3\n11', '3 4 4
3 8
4 7', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Combination Sum')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'8 7 4 3\n11'
  );
-- Test cases for: Word Search
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4\nA B C E\nS F C S\nA D E E\nABCCED', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4\nA B C E\nS F C S\nA D E E\nABCCED'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4\nA B C E\nS F C S\nA D E E\nSEE', 'True', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4\nA B C E\nS F C S\nA D E E\nSEE'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4\nA B C E\nS F C S\nA D E E\nABCB', 'False', FALSE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4\nA B C E\nS F C S\nA D E E\nABCB'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\na\na', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\na\na'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'1 1\na\nb', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'1 1\na\nb'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2\nA B\nC D\nACDB', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2\nA B\nC D\nACDB'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'2 2\nA B\nC D\nABCD', 'False', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'2 2\nA B\nC D\nABCD'
  );
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, E'3 4\nA B C E\nS F E S\nA D E E\nABCESEEEFS', 'True', TRUE
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER('Word Search')
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = E'3 4\nA B C E\nS F E S\nA D E E\nABCESEEEFS'
  );
