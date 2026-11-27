/**
 * Language-specific starter code templates for DevMirror coding problems.
 * Provides starter methods matching standard LeetCode class Solution signatures
 * across Java 17, Python 3, C++17, C, and JavaScript.
 */

export const SUPPORTED_LANGUAGES = [
  { id: 'JAVA', label: 'Java 17', monacoLang: 'java', icon: '☕' },
  { id: 'PYTHON', label: 'Python 3', monacoLang: 'python', icon: '🐍' },
  { id: 'CPP', label: 'C++17', monacoLang: 'cpp', icon: '⚡' },
  { id: 'C', label: 'C', monacoLang: 'c', icon: '🔵' },
  { id: 'JAVASCRIPT', label: 'JavaScript', monacoLang: 'javascript', icon: '🟨' },
]

export const STARTER_TEMPLATES = {
  "two sum": {
    "JAVA": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        # Write your solution here\n        return []\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> twoSum(std::vector<int>& nums, int target) {\n        // Write your solution here\n        return {};\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    *returnSize = 0;\n    return NULL;\n}",
    "JAVASCRIPT": "class Solution {\n    twoSum(nums, target) {\n        // Write your solution here\n        return [];\n    }\n}"
  },
  "contains duplicate": {
    "JAVA": "class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def containsDuplicate(self, nums: list[int]) -> bool:\n        # Write your solution here\n        return False\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    bool containsDuplicate(std::vector<int>& nums) {\n        // Write your solution here\n        return false;\n    }\n};",
    "C": "#include <stdbool.h>\n\nbool containsDuplicate(int* nums, int numsSize) {\n    // Write your solution here\n    return false;\n}",
    "JAVASCRIPT": "class Solution {\n    containsDuplicate(nums) {\n        // Write your solution here\n        return false;\n    }\n}"
  },
  "valid anagram": {
    "JAVA": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isAnagram(self, s1: str, s2: str) -> bool:\n        # Write your solution here\n        return False\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    bool isAnagram(std::string s1, std::string s2) {\n        // Write your solution here\n        return false;\n    }\n};",
    "C": "#include <stdbool.h>\n\nbool isAnagram(char* s1, char* s2) {\n    // Write your solution here\n    return false;\n}",
    "JAVASCRIPT": "class Solution {\n    isAnagram(s1, s2) {\n        // Write your solution here\n        return false;\n    }\n}"
  },
  "group anagrams": {
    "JAVA": "import java.util.*;\nclass Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "top k frequent elements": {
    "JAVA": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        // Write your solution here\n        return new int[]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def topKFrequent(self, nums: list[int], k: int) -> list[int]:\n        # Write your solution here\n        return []\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> topKFrequent(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return {};\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* topKFrequent(int* nums, int numsSize, int k, int* returnSize) {\n    *returnSize = 0;\n    return NULL;\n}",
    "JAVASCRIPT": "class Solution {\n    topKFrequent(nums, k) {\n        // Write your solution here\n        return [];\n    }\n}"
  },
  "product of array except self": {
    "JAVA": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        // Write your solution here\n        return new int[]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def productExceptSelf(self, nums: list[int]) -> list[int]:\n        # Write your solution here\n        return nums\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> productExceptSelf(std::vector<int>& nums) {\n        // Write your solution here\n        return nums;\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* productExceptSelf(int* nums, int numsSize, int* returnSize) {\n    *returnSize = numsSize;\n    return nums;\n}",
    "JAVASCRIPT": "class Solution {\n    productExceptSelf(nums) {\n        // Write your solution here\n        return nums;\n    }\n}"
  },
  "maximum subarray": {
    "JAVA": "class Solution {\n    public int maxSubArray(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int maxSubArray(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int maxSubArray(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    maxSubArray(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "maximum product subarray": {
    "JAVA": "class Solution {\n    public int maxProduct(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def maxProduct(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int maxProduct(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int maxProduct(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    maxProduct(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "find the duplicate number": {
    "JAVA": "class Solution {\n    public int findDuplicate(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def findDuplicate(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int findDuplicate(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int findDuplicate(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    findDuplicate(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "missing number": {
    "JAVA": "class Solution {\n    public int missingNumber(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def missingNumber(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int missingNumber(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int missingNumber(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    missingNumber(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "majority element": {
    "JAVA": "class Solution {\n    public int majorityElement(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def majorityElement(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int majorityElement(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int majorityElement(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    majorityElement(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "longest consecutive sequence": {
    "JAVA": "class Solution {\n    public int longestConsecutive(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def longestConsecutive(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int longestConsecutive(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int longestConsecutive(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    longestConsecutive(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "move zeroes": {
    "JAVA": "class Solution {\n    public void moveZeroes(int[] nums) {\n        // Write your solution here\n    }\n}",
    "PYTHON": "class Solution:\n    def moveZeroes(self, nums: list[int]) -> list[int]:\n        # Write your solution here\n        return nums\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> moveZeroes(std::vector<int>& nums) {\n        // Write your solution here\n        return nums;\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* moveZeroes(int* nums, int numsSize, int* returnSize) {\n    *returnSize = numsSize;\n    return nums;\n}",
    "JAVASCRIPT": "class Solution {\n    moveZeroes(nums) {\n        // Write your solution here\n        return nums;\n    }\n}"
  },
  "merge sorted array": {
    "JAVA": "class Solution {\n    public void merge(int[] nums1, int m, int[] nums2, int n) {\n        // Write your solution here\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "best time to buy and sell stock": {
    "JAVA": "class Solution {\n    public int maxProfit(int[] prices) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def maxProfit(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int maxProfit(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int maxProfit(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    maxProfit(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "reverse string": {
    "JAVA": "class Solution {\n    public void reverseString(char[] s) {\n        // Write your solution here\n    }\n}",
    "PYTHON": "class Solution:\n    def reverseString(self, s: str) -> str:\n        # Write your solution here\n        return \"\"\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    std::string reverseString(std::string s) {\n        // Write your solution here\n        return \"\";\n    }\n};",
    "C": "char* reverseString(char* s) {\n    // Write your solution here\n    return s;\n}",
    "JAVASCRIPT": "class Solution {\n    reverseString(s) {\n        // Write your solution here\n        return \"\";\n    }\n}"
  },
  "reverse words in a string": {
    "JAVA": "class Solution {\n    public String reverseWords(String s) {\n        // Write your solution here\n        return \"\";\n    }\n}",
    "PYTHON": "class Solution:\n    def reverseWords(self, s: str) -> str:\n        # Write your solution here\n        return \"\"\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    std::string reverseWords(std::string s) {\n        // Write your solution here\n        return \"\";\n    }\n};",
    "C": "char* reverseWords(char* s) {\n    // Write your solution here\n    return s;\n}",
    "JAVASCRIPT": "class Solution {\n    reverseWords(s) {\n        // Write your solution here\n        return \"\";\n    }\n}"
  },
  "longest substring without repeating characters": {
    "JAVA": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(std::string s) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int lengthOfLongestSubstring(char* s) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    lengthOfLongestSubstring(s) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "valid palindrome": {
    "JAVA": "class Solution {\n    public boolean isPalindrome(String s) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isPalindrome(self, s: str) -> bool:\n        # Write your solution here\n        return False\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    bool isPalindrome(std::string s) {\n        // Write your solution here\n        return false;\n    }\n};",
    "C": "#include <stdbool.h>\n\nbool isPalindrome(char* s) {\n    // Write your solution here\n    return false;\n}",
    "JAVASCRIPT": "class Solution {\n    isPalindrome(s) {\n        // Write your solution here\n        return false;\n    }\n}"
  },
  "longest palindromic substring": {
    "JAVA": "class Solution {\n    public String longestPalindrome(String s) {\n        // Write your solution here\n        return \"\";\n    }\n}",
    "PYTHON": "class Solution:\n    def longestPalindrome(self, s: str) -> str:\n        # Write your solution here\n        return \"\"\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    std::string longestPalindrome(std::string s) {\n        // Write your solution here\n        return \"\";\n    }\n};",
    "C": "char* longestPalindrome(char* s) {\n    // Write your solution here\n    return s;\n}",
    "JAVASCRIPT": "class Solution {\n    longestPalindrome(s) {\n        // Write your solution here\n        return \"\";\n    }\n}"
  },
  "palindrome number": {
    "JAVA": "class Solution {\n    public boolean isPalindrome(int x) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isPalindromeNumber(self, x: int) -> bool:\n        # Write your solution here\n        return False\n",
    "CPP": "class Solution {\npublic:\n    bool isPalindromeNumber(int x) {\n        // Write your solution here\n        return false;\n    }\n};",
    "C": "#include <stdbool.h>\n\nbool isPalindromeNumber(int x) {\n    // Write your solution here\n    return false;\n}",
    "JAVASCRIPT": "class Solution {\n    isPalindromeNumber(x) {\n        // Write your solution here\n        return false;\n    }\n}"
  },
  "string compression": {
    "JAVA": "class Solution {\n    public int compress(char[] chars) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "find the first occurrence in a string": {
    "JAVA": "class Solution {\n    public int strStr(String haystack, String needle) {\n        // Write your solution here\n        return -1;\n    }\n}",
    "PYTHON": "class Solution:\n    def strStr(self, s1: str, s2: str) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    int strStr(std::string s1, std::string s2) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int strStr(char* s1, char* s2) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    strStr(s1, s2) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "longest common prefix": {
    "JAVA": "class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        // Write your solution here\n        return \"\";\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "valid parentheses": {
    "JAVA": "class Solution {\n    public boolean isValid(String s) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isValid(self, s: str) -> bool:\n        # Write your solution here\n        return False\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    bool isValid(std::string s) {\n        // Write your solution here\n        return false;\n    }\n};",
    "C": "#include <stdbool.h>\n\nbool isValid(char* s) {\n    // Write your solution here\n    return false;\n}",
    "JAVASCRIPT": "class Solution {\n    isValid(s) {\n        // Write your solution here\n        return false;\n    }\n}"
  },
  "two sum ii": {
    "JAVA": "class Solution {\n    public int[] twoSum(int[] numbers, int target) {\n        // Write your solution here\n        return new int[]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def twoSumII(self, nums: list[int], k: int) -> list[int]:\n        # Write your solution here\n        return []\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> twoSumII(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return {};\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* twoSumII(int* nums, int numsSize, int k, int* returnSize) {\n    *returnSize = 0;\n    return NULL;\n}",
    "JAVASCRIPT": "class Solution {\n    twoSumII(nums, k) {\n        // Write your solution here\n        return [];\n    }\n}"
  },
  "3sum": {
    "JAVA": "import java.util.*;\nclass Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "container with most water": {
    "JAVA": "class Solution {\n    public int maxArea(int[] height) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def maxArea(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int maxArea(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int maxArea(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    maxArea(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "remove duplicates from sorted array": {
    "JAVA": "class Solution {\n    public int removeDuplicates(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "squares of a sorted array": {
    "JAVA": "class Solution {\n    public int[] sortedSquares(int[] nums) {\n        // Write your solution here\n        return new int[]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def sortedSquares(self, nums: list[int]) -> list[int]:\n        # Write your solution here\n        return nums\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> sortedSquares(std::vector<int>& nums) {\n        // Write your solution here\n        return nums;\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* sortedSquares(int* nums, int numsSize, int* returnSize) {\n    *returnSize = numsSize;\n    return nums;\n}",
    "JAVASCRIPT": "class Solution {\n    sortedSquares(nums) {\n        // Write your solution here\n        return nums;\n    }\n}"
  },
  "minimum size subarray sum": {
    "JAVA": "class Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def minSubArrayLen(self, nums: list[int], k: int) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int minSubArrayLen(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int minSubArrayLen(int* nums, int numsSize, int k) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    minSubArrayLen(nums, k) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "permutation in string": {
    "JAVA": "class Solution {\n    public boolean checkInclusion(String s1, String s2) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def checkInclusion(self, s1: str, s2: str) -> bool:\n        # Write your solution here\n        return False\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    bool checkInclusion(std::string s1, std::string s2) {\n        // Write your solution here\n        return false;\n    }\n};",
    "C": "#include <stdbool.h>\n\nbool checkInclusion(char* s1, char* s2) {\n    // Write your solution here\n    return false;\n}",
    "JAVASCRIPT": "class Solution {\n    checkInclusion(s1, s2) {\n        // Write your solution here\n        return false;\n    }\n}"
  },
  "sliding window maximum": {
    "JAVA": "class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        // Write your solution here\n        return new int[]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def maxSlidingWindow(self, nums: list[int], k: int) -> list[int]:\n        # Write your solution here\n        return []\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> maxSlidingWindow(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return {};\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* maxSlidingWindow(int* nums, int numsSize, int k, int* returnSize) {\n    *returnSize = 0;\n    return NULL;\n}",
    "JAVASCRIPT": "class Solution {\n    maxSlidingWindow(nums, k) {\n        // Write your solution here\n        return [];\n    }\n}"
  },
  "binary search": {
    "JAVA": "class Solution {\n    public int search(int[] nums, int target) {\n        // Write your solution here\n        return -1;\n    }\n}",
    "PYTHON": "class Solution:\n    def search(self, nums: list[int], target: int) -> int:\n        # Write your solution here\n        return -1\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int search(std::vector<int>& nums, int target) {\n        // Write your solution here\n        return -1;\n    }\n};",
    "C": "int search(int* nums, int numsSize, int target) {\n    // Write your solution here\n    return -1;\n}",
    "JAVASCRIPT": "class Solution {\n    search(nums, target) {\n        // Write your solution here\n        return -1;\n    }\n}"
  },
  "search insert position": {
    "JAVA": "class Solution {\n    public int searchInsert(int[] nums, int target) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def searchInsert(self, nums: list[int], k: int) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int searchInsert(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int searchInsert(int* nums, int numsSize, int k) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    searchInsert(nums, k) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "search in rotated sorted array": {
    "JAVA": "class Solution {\n    public int search(int[] nums, int target) {\n        // Write your solution here\n        return -1;\n    }\n}",
    "PYTHON": "class Solution:\n    def searchRotated(self, nums: list[int], k: int) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int searchRotated(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int searchRotated(int* nums, int numsSize, int k) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    searchRotated(nums, k) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "find minimum in rotated sorted array": {
    "JAVA": "class Solution {\n    public int findMin(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def findMin(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int findMin(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int findMin(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    findMin(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "first and last position of element": {
    "JAVA": "class Solution {\n    public int[] searchRange(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{-1, -1};\n    }\n}",
    "PYTHON": "class Solution:\n    def searchRange(self, nums: list[int], k: int) -> list[int]:\n        # Write your solution here\n        return []\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> searchRange(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return {};\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* searchRange(int* nums, int numsSize, int k, int* returnSize) {\n    *returnSize = 0;\n    return NULL;\n}",
    "JAVASCRIPT": "class Solution {\n    searchRange(nums, k) {\n        // Write your solution here\n        return [];\n    }\n}"
  },
  "sqrt(x)": {
    "JAVA": "class Solution {\n    public int mySqrt(int x) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def mySqrt(self, n: int) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int mySqrt(int n) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int mySqrt(int n) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    mySqrt(n) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "koko eating bananas": {
    "JAVA": "class Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def minEatingSpeed(self, nums: list[int], k: int) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int minEatingSpeed(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int minEatingSpeed(int* nums, int numsSize, int k) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    minEatingSpeed(nums, k) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "median of two sorted arrays": {
    "JAVA": "class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        // Write your solution here\n        return 0.0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "reverse linked list": {
    "JAVA": "class Solution {\n    public ListNode reverseList(ListNode head) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def reverseList(self, head):\n        # Write your solution here\n        return None\n",
    "CPP": "class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        // Write your solution here\n        return nullptr;\n    }\n};",
    "C": "struct ListNode* reverseList(struct ListNode* head) {\n    // Write your solution here\n    return NULL;\n}",
    "JAVASCRIPT": "class Solution {\n    reverseList(head) {\n        // Write your solution here\n        return null;\n    }\n}"
  },
  "merge two sorted lists": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def mergeTwoLists(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* mergeTwoLists(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    mergeTwoLists(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "linked list cycle": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode(int x) {\n *         val = x;\n *         next = null;\n *     }\n * }\n */\nclass Solution {\n    public boolean hasCycle(ListNode head) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def hasCycle(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* hasCycle(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* hasCycle(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    hasCycle(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "remove nth node from end": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def removeNthFromEnd(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* removeNthFromEnd(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    removeNthFromEnd(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "middle of the linked list": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode middleNode(ListNode head) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def middleNode(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* middleNode(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* middleNode(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    middleNode(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "palindrome linked list": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public boolean isPalindrome(ListNode head) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isPalindromeList(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* isPalindromeList(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* isPalindromeList(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    isPalindromeList(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "add two numbers": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def addTwoNumbers(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* addTwoNumbers(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* addTwoNumbers(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    addTwoNumbers(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "intersection of two linked lists": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode(int x) {\n *         val = x;\n *         next = null;\n *     }\n * }\n */\nclass Solution {\n    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def getIntersectionNode(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* getIntersectionNode(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* getIntersectionNode(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    getIntersectionNode(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "rotate list": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode rotateRight(ListNode head, int k) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def rotateRight(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* rotateRight(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* rotateRight(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    rotateRight(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "reorder list": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public void reorderList(ListNode head) {\n        // Write your solution here\n    }\n}",
    "PYTHON": "class Solution:\n    def reorderList(self, head):\n        # Write your solution here\n        return head\n",
    "CPP": "class Solution {\npublic:\n    ListNode* reorderList(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};",
    "C": "struct ListNode* reorderList(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}",
    "JAVASCRIPT": "class Solution {\n    reorderList(head) {\n        // Write your solution here\n        return head;\n    }\n}"
  },
  "implement stack using queues": {
    "JAVA": "import java.util.*;\nclass MyStack {\n    public MyStack() {}\n    public void push(int x) {}\n    public int pop() { return 0; }\n    public int top() { return 0; }\n    public boolean empty() { return false; }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "implement queue using stacks": {
    "JAVA": "import java.util.*;\nclass MyQueue {\n    public MyQueue() {}\n    public void push(int x) {}\n    public int pop() { return 0; }\n    public int peek() { return 0; }\n    public boolean empty() { return false; }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "min stack": {
    "JAVA": "import java.util.*;\nclass MinStack {\n    public MinStack() {}\n    public void push(int val) {}\n    public void pop() {}\n    public int top() { return 0; }\n    public int getMin() { return 0; }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "daily temperatures": {
    "JAVA": "class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        // Write your solution here\n        return new int[]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def dailyTemperatures(self, nums: list[int]) -> list[int]:\n        # Write your solution here\n        return nums\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> dailyTemperatures(std::vector<int>& nums) {\n        // Write your solution here\n        return nums;\n    }\n};",
    "C": "#include <stdlib.h>\n\nint* dailyTemperatures(int* nums, int numsSize, int* returnSize) {\n    *returnSize = numsSize;\n    return nums;\n}",
    "JAVASCRIPT": "class Solution {\n    dailyTemperatures(nums) {\n        // Write your solution here\n        return nums;\n    }\n}"
  },
  "next greater element i": {
    "JAVA": "class Solution {\n    public int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        // Write your solution here\n        return new int[]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "evaluate reverse polish notation": {
    "JAVA": "class Solution {\n    public int evalRPN(String[] tokens) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "largest rectangle in histogram": {
    "JAVA": "class Solution {\n    public int largestRectangleArea(int[] heights) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def largestRectangleArea(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int largestRectangleArea(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int largestRectangleArea(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    largestRectangleArea(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "simplify path": {
    "JAVA": "class Solution {\n    public String simplifyPath(String path) {\n        // Write your solution here\n        return \"\";\n    }\n}",
    "PYTHON": "class Solution:\n    def simplifyPath(self, s: str) -> str:\n        # Write your solution here\n        return \"\"\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    std::string simplifyPath(std::string s) {\n        // Write your solution here\n        return \"\";\n    }\n};",
    "C": "char* simplifyPath(char* s) {\n    // Write your solution here\n    return s;\n}",
    "JAVASCRIPT": "class Solution {\n    simplifyPath(s) {\n        // Write your solution here\n        return \"\";\n    }\n}"
  },
  "maximum depth of binary tree": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public int maxDepth(TreeNode root) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def maxDepth(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int maxDepth(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    maxDepth(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "invert binary tree": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public TreeNode invertTree(TreeNode root) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def invertTree(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int invertTree(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int invertTree(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    invertTree(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "same tree": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isSameTree(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int isSameTree(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int isSameTree(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    isSameTree(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "subtree of another tree": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public boolean isSubtree(TreeNode root, TreeNode subRoot) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isSubtree(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int isSubtree(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int isSubtree(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    isSubtree(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "binary tree level order traversal": {
    "JAVA": "import java.util.*;\n/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}",
    "PYTHON": "class Solution:\n    def levelOrder(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int levelOrder(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int levelOrder(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    levelOrder(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "diameter of binary tree": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public int diameterOfBinaryTree(TreeNode root) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def diameterOfBinaryTree(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int diameterOfBinaryTree(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int diameterOfBinaryTree(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    diameterOfBinaryTree(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "balanced binary tree": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public boolean isBalanced(TreeNode root) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isBalanced(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int isBalanced(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int isBalanced(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    isBalanced(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "lowest common ancestor of a binary tree": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode(int x) { val = x; }\n * }\n */\nclass Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def lowestCommonAncestor(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int lowestCommonAncestor(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int lowestCommonAncestor(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    lowestCommonAncestor(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "validate binary search tree": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public boolean isValidBST(TreeNode root) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def isValidBST(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int isValidBST(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int isValidBST(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    isValidBST(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "kth smallest element in a bst": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public int kthSmallest(TreeNode root, int k) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def kthSmallest(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int kthSmallest(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int kthSmallest(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    kthSmallest(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "construct binary tree from traversal": {
    "JAVA": "/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public TreeNode buildTree(int[] preorder, int[] inorder) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def buildTree(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int buildTree(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int buildTree(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    buildTree(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "binary tree right side view": {
    "JAVA": "import java.util.*;\n/**\n * Definition for a binary tree node.\n * public class TreeNode {\n *     int val;\n *     TreeNode left;\n *     TreeNode right;\n *     TreeNode() {}\n *     TreeNode(int val) { this.val = val; }\n *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }\n * }\n */\nclass Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}",
    "PYTHON": "class Solution:\n    def rightSideView(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int rightSideView(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int rightSideView(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    rightSideView(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "kth largest element in an array": {
    "JAVA": "class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def findKthLargest(self, nums: list[int], k: int) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int findKthLargest(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int findKthLargest(int* nums, int numsSize, int k) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    findKthLargest(nums, k) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "last stone weight": {
    "JAVA": "class Solution {\n    public int lastStoneWeight(int[] stones) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def lastStoneWeight(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int lastStoneWeight(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int lastStoneWeight(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    lastStoneWeight(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "find median from data stream": {
    "JAVA": "import java.util.*;\nclass MedianFinder {\n    public MedianFinder() {}\n    public void addNum(int num) {}\n    public double findMedian() { return 0.0; }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "merge k sorted lists": {
    "JAVA": "/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "task scheduler": {
    "JAVA": "class Solution {\n    public int leastInterval(char[] tasks, int n) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "number of islands": {
    "JAVA": "class Solution {\n    public int numIslands(char[][] grid) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "clone graph": {
    "JAVA": "import java.util.*;\n/*\n// Definition for a Node.\nclass Node {\n    public int val;\n    public List<Node> neighbors;\n    public Node() { val = 0; neighbors = new ArrayList<Node>(); }\n    public Node(int _val) { val = _val; neighbors = new ArrayList<Node>(); }\n    public Node(int _val, ArrayList<Node> _neighbors) { val = _val; neighbors = _neighbors; }\n}\n*/\nclass Solution {\n    public Node cloneGraph(Node node) {\n        // Write your solution here\n        return null;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "course schedule": {
    "JAVA": "class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "rotting oranges": {
    "JAVA": "class Solution {\n    public int orangesRotting(int[][] grid) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "pacific atlantic water flow": {
    "JAVA": "import java.util.*;\nclass Solution {\n    public List<List<Integer>> pacificAtlantic(int[][] heights) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "graph valid tree": {
    "JAVA": "class Solution {\n    public boolean validTree(int n, int[][] edges) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def validTree(self, root):\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int validTree(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int validTree(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    validTree(root) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "number of connected components": {
    "JAVA": "class Solution {\n    public int countComponents(int n, int[][] edges) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "climbing stairs": {
    "JAVA": "class Solution {\n    public int climbStairs(int n) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def climbStairs(self, n: int) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "class Solution {\npublic:\n    int climbStairs(int n) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int climbStairs(int n) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    climbStairs(n) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "house robber": {
    "JAVA": "class Solution {\n    public int rob(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def rob(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int rob(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int rob(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    rob(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "house robber ii": {
    "JAVA": "class Solution {\n    public int rob(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def robII(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int robII(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int robII(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    robII(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "coin change": {
    "JAVA": "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Write your solution here\n        return -1;\n    }\n}",
    "PYTHON": "class Solution:\n    def coinChange(self, nums: list[int], k: int) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int coinChange(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int coinChange(int* nums, int numsSize, int k) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    coinChange(nums, k) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "longest increasing subsequence": {
    "JAVA": "class Solution {\n    public int lengthOfLIS(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def lengthOfLIS(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int lengthOfLIS(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int lengthOfLIS(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    lengthOfLIS(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "longest common subsequence": {
    "JAVA": "class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def longestCommonSubsequence(self, s1: str, s2: str) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <string>\n\nclass Solution {\npublic:\n    int longestCommonSubsequence(std::string s1, std::string s2) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int longestCommonSubsequence(char* s1, char* s2) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    longestCommonSubsequence(s1, s2) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "word break": {
    "JAVA": "import java.util.*;\nclass Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "unique paths": {
    "JAVA": "class Solution {\n    public int uniquePaths(int m, int n) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "decode ways": {
    "JAVA": "class Solution {\n    public int numDecodings(String s) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "partition equal subset sum": {
    "JAVA": "class Solution {\n    public boolean canPartition(int[] nums) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def canPartition(self, nums: list[int]) -> bool:\n        # Write your solution here\n        return False\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    bool canPartition(std::vector<int>& nums) {\n        // Write your solution here\n        return false;\n    }\n};",
    "C": "#include <stdbool.h>\n\nbool canPartition(int* nums, int numsSize) {\n    // Write your solution here\n    return false;\n}",
    "JAVASCRIPT": "class Solution {\n    canPartition(nums) {\n        // Write your solution here\n        return false;\n    }\n}"
  },
  "jump game": {
    "JAVA": "class Solution {\n    public boolean canJump(int[] nums) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def canJump(self, nums: list[int]) -> bool:\n        # Write your solution here\n        return False\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    bool canJump(std::vector<int>& nums) {\n        // Write your solution here\n        return false;\n    }\n};",
    "C": "#include <stdbool.h>\n\nbool canJump(int* nums, int numsSize) {\n    // Write your solution here\n    return false;\n}",
    "JAVASCRIPT": "class Solution {\n    canJump(nums) {\n        // Write your solution here\n        return false;\n    }\n}"
  },
  "jump game ii": {
    "JAVA": "class Solution {\n    public int jump(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n}",
    "PYTHON": "class Solution:\n    def jump(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n",
    "CPP": "#include <vector>\n\nclass Solution {\npublic:\n    int jump(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};",
    "C": "int jump(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}",
    "JAVASCRIPT": "class Solution {\n    jump(nums) {\n        // Write your solution here\n        return 0;\n    }\n}"
  },
  "merge intervals": {
    "JAVA": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        // Write your solution here\n        return new int[][]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "insert interval": {
    "JAVA": "class Solution {\n    public int[][] insert(int[][] intervals, int[] newInterval) {\n        // Write your solution here\n        return new int[][]{};\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "subsets": {
    "JAVA": "import java.util.*;\nclass Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "combination sum": {
    "JAVA": "import java.util.*;\nclass Solution {\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  },
  "word search": {
    "JAVA": "class Solution {\n    public boolean exist(char[][] board, String word) {\n        // Write your solution here\n        return false;\n    }\n}",
    "PYTHON": "class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n",
    "CPP": "class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};",
    "C": "void solve() {\n    // Write your solution here\n}",
    "JAVASCRIPT": "class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}"
  }
};

/**
 * Resolves a normalized language identifier string (e.g. 'JAVA', 'PYTHON', 'CPP', 'C', 'JAVASCRIPT')
 * from any case-insensitive language string or alias.
 */
export function normalizeLanguage(lang) {
  if (!lang) return 'JAVA'
  const clean = String(lang).trim().toUpperCase().replace(/[\s_-]+/g, '')
  switch (clean) {
    case 'JAVA':
    case 'JAVA17':
      return 'JAVA'
    case 'PYTHON':
    case 'PYTHON3':
    case 'PY':
      return 'PYTHON'
    case 'CPP':
    case 'C++':
    case 'C++17':
    case 'CPP17':
    case 'CXX':
      return 'CPP'
    case 'C':
    case 'C11':
      return 'C'
    case 'JAVASCRIPT':
    case 'JS':
    case 'NODE':
    case 'NODEJS':
      return 'JAVASCRIPT'
    default:
      return 'JAVA'
  }
}

/**
 * Returns Monaco editor language mode for the given language identifier.
 */
export function getMonacoLanguage(lang) {
  const norm = normalizeLanguage(lang)
  switch (norm) {
    case 'PYTHON':
      return 'python'
    case 'CPP':
      return 'cpp'
    case 'C':
      return 'c'
    case 'JAVASCRIPT':
      return 'javascript'
    case 'JAVA':
    default:
      return 'java'
  }
}

/**
 * Retrieves the starter template for a problem and language.
 */
export function getStarterCode(problemTitle, language, defaultStarterCode = '') {
  const langKey = normalizeLanguage(language)

  // Prioritize problem's explicit starter code for Java if present
  if (langKey === 'JAVA' && defaultStarterCode && defaultStarterCode.trim()) {
    return defaultStarterCode
  }

  if (!problemTitle) return defaultStarterCode || ''
  const titleKey = problemTitle.trim().toLowerCase()

  if (STARTER_TEMPLATES[titleKey] && STARTER_TEMPLATES[titleKey][langKey]) {
    return STARTER_TEMPLATES[titleKey][langKey]
  }

  return defaultStarterCode || ''
}
