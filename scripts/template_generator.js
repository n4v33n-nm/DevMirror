// scripts/template_generator.js
// Generates frontend/src/utils/starterCodeTemplates.js with full multi-language starter codes for 100 DSA problems.

function generateStarterTemplatesJs(problems) {
  const templates = {};

  for (const p of problems) {
    const key = p.title.trim().toLowerCase();
    templates[key] = generateTemplatesForProblem(p);
  }

  return `/**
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

export const STARTER_TEMPLATES = ${JSON.stringify(templates, null, 2)};

/**
 * Resolves a normalized language identifier string (e.g. 'JAVA', 'PYTHON', 'CPP', 'C', 'JAVASCRIPT')
 * from any case-insensitive language string or alias.
 */
export function normalizeLanguage(lang) {
  if (!lang) return 'JAVA'
  const clean = String(lang).trim().toUpperCase().replace(/[\\s_-]+/g, '')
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
`;
}

function generateTemplatesForProblem(p) {
  const m = p.methodName;
  const t = p.title.toLowerCase();

  // Special structures
  if (t === 'two sum') {
    return {
      JAVA: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{};\n    }\n}`,
      PYTHON: `class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        # Write your solution here\n        return []\n`,
      CPP: `#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> twoSum(std::vector<int>& nums, int target) {\n        // Write your solution here\n        return {};\n    }\n};`,
      C: `#include <stdlib.h>\n\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    *returnSize = 0;\n    return NULL;\n}`,
      JAVASCRIPT: `class Solution {\n    twoSum(nums, target) {\n        // Write your solution here\n        return [];\n    }\n}`
    };
  }

  if (t === 'valid parentheses') {
    return {
      JAVA: `class Solution {\n    public boolean isValid(String s) {\n        // Write your solution here\n        return false;\n    }\n}`,
      PYTHON: `class Solution:\n    def isValid(self, s: str) -> bool:\n        # Write your solution here\n        return False\n`,
      CPP: `#include <string>\n\nclass Solution {\npublic:\n    bool isValid(std::string s) {\n        // Write your solution here\n        return false;\n    }\n};`,
      C: `#include <stdbool.h>\n\nbool isValid(char* s) {\n    // Write your solution here\n    return false;\n}`,
      JAVASCRIPT: `class Solution {\n    isValid(s) {\n        // Write your solution here\n        return false;\n    }\n}`
    };
  }

  if (t === 'reverse linked list') {
    return {
      JAVA: `class Solution {\n    public ListNode reverseList(ListNode head) {\n        // Write your solution here\n        return null;\n    }\n}`,
      PYTHON: `class Solution:\n    def reverseList(self, head):\n        # Write your solution here\n        return None\n`,
      CPP: `class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        // Write your solution here\n        return nullptr;\n    }\n};`,
      C: `struct ListNode* reverseList(struct ListNode* head) {\n    // Write your solution here\n    return NULL;\n}`,
      JAVASCRIPT: `class Solution {\n    reverseList(head) {\n        // Write your solution here\n        return null;\n    }\n}`
    };
  }

  if (t === 'binary search') {
    return {
      JAVA: `class Solution {\n    public int search(int[] nums, int target) {\n        // Write your solution here\n        return -1;\n    }\n}`,
      PYTHON: `class Solution:\n    def search(self, nums: list[int], target: int) -> int:\n        # Write your solution here\n        return -1\n`,
      CPP: `#include <vector>\n\nclass Solution {\npublic:\n    int search(std::vector<int>& nums, int target) {\n        // Write your solution here\n        return -1;\n    }\n};`,
      C: `int search(int* nums, int numsSize, int target) {\n    // Write your solution here\n    return -1;\n}`,
      JAVASCRIPT: `class Solution {\n    search(nums, target) {\n        // Write your solution here\n        return -1;\n    }\n}`
    };
  }

  if (t === 'longest substring without repeating characters') {
    return {
      JAVA: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Write your solution here\n        return 0;\n    }\n}`,
      PYTHON: `class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        # Write your solution here\n        return 0\n`,
      CPP: `#include <string>\n\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(std::string s) {\n        // Write your solution here\n        return 0;\n    }\n};`,
      C: `int lengthOfLongestSubstring(char* s) {\n    // Write your solution here\n    return 0;\n}`,
      JAVASCRIPT: `class Solution {\n    lengthOfLongestSubstring(s) {\n        // Write your solution here\n        return 0;\n    }\n}`
    };
  }

  // Generic archetypes based on problem archetype
  const arch = p.archetype;

  if (arch === 'ARRAY_TO_INT') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, nums: list[int]) -> int:\n        # Write your solution here\n        return 0\n`,
      CPP: `#include <vector>\n\nclass Solution {\npublic:\n    int ${m}(std::vector<int>& nums) {\n        // Write your solution here\n        return 0;\n    }\n};`,
      C: `int ${m}(int* nums, int numsSize) {\n    // Write your solution here\n    return 0;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(nums) {\n        // Write your solution here\n        return 0;\n    }\n}`
    };
  }

  if (arch === 'ARRAY_TO_BOOL') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, nums: list[int]) -> bool:\n        # Write your solution here\n        return False\n`,
      CPP: `#include <vector>\n\nclass Solution {\npublic:\n    bool ${m}(std::vector<int>& nums) {\n        // Write your solution here\n        return false;\n    }\n};`,
      C: `#include <stdbool.h>\n\nbool ${m}(int* nums, int numsSize) {\n    // Write your solution here\n    return false;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(nums) {\n        // Write your solution here\n        return false;\n    }\n}`
    };
  }

  if (arch === 'ARRAY_TO_ARRAY' || arch === 'ARRAY_IN_PLACE') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, nums: list[int]) -> list[int]:\n        # Write your solution here\n        return nums\n`,
      CPP: `#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> ${m}(std::vector<int>& nums) {\n        // Write your solution here\n        return nums;\n    }\n};`,
      C: `#include <stdlib.h>\n\nint* ${m}(int* nums, int numsSize, int* returnSize) {\n    *returnSize = numsSize;\n    return nums;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(nums) {\n        // Write your solution here\n        return nums;\n    }\n}`
    };
  }

  if (arch === 'ARRAY_AND_INT_TO_INT' || arch === 'INT_AND_ARRAY_TO_INT') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, nums: list[int], k: int) -> int:\n        # Write your solution here\n        return 0\n`,
      CPP: `#include <vector>\n\nclass Solution {\npublic:\n    int ${m}(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n};`,
      C: `int ${m}(int* nums, int numsSize, int k) {\n    // Write your solution here\n    return 0;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(nums, k) {\n        // Write your solution here\n        return 0;\n    }\n}`
    };
  }

  if (arch === 'ARRAY_AND_INT_TO_ARRAY' || arch === 'ARRAY_AND_INT_TO_SORTED_ARRAY') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, nums: list[int], k: int) -> list[int]:\n        # Write your solution here\n        return []\n`,
      CPP: `#include <vector>\n\nclass Solution {\npublic:\n    std::vector<int> ${m}(std::vector<int>& nums, int k) {\n        // Write your solution here\n        return {};\n    }\n};`,
      C: `#include <stdlib.h>\n\nint* ${m}(int* nums, int numsSize, int k, int* returnSize) {\n    *returnSize = 0;\n    return NULL;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(nums, k) {\n        // Write your solution here\n        return [];\n    }\n}`
    };
  }

  if (arch === 'STRING_TO_BOOL') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, s: str) -> bool:\n        # Write your solution here\n        return False\n`,
      CPP: `#include <string>\n\nclass Solution {\npublic:\n    bool ${m}(std::string s) {\n        // Write your solution here\n        return false;\n    }\n};`,
      C: `#include <stdbool.h>\n\nbool ${m}(char* s) {\n    // Write your solution here\n    return false;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(s) {\n        // Write your solution here\n        return false;\n    }\n}`
    };
  }

  if (arch === 'STRING_TO_STRING' || arch === 'STRING_REVERSE') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, s: str) -> str:\n        # Write your solution here\n        return ""\n`,
      CPP: `#include <string>\n\nclass Solution {\npublic:\n    std::string ${m}(std::string s) {\n        // Write your solution here\n        return "";\n    }\n};`,
      C: `char* ${m}(char* s) {\n    // Write your solution here\n    return s;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(s) {\n        // Write your solution here\n        return "";\n    }\n}`
    };
  }

  if (arch === 'TWO_STRINGS_TO_BOOL') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, s1: str, s2: str) -> bool:\n        # Write your solution here\n        return False\n`,
      CPP: `#include <string>\n\nclass Solution {\npublic:\n    bool ${m}(std::string s1, std::string s2) {\n        // Write your solution here\n        return false;\n    }\n};`,
      C: `#include <stdbool.h>\n\nbool ${m}(char* s1, char* s2) {\n    // Write your solution here\n    return false;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(s1, s2) {\n        // Write your solution here\n        return false;\n    }\n}`
    };
  }

  if (arch === 'TWO_STRINGS_TO_INT') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, s1: str, s2: str) -> int:\n        # Write your solution here\n        return 0\n`,
      CPP: `#include <string>\n\nclass Solution {\npublic:\n    int ${m}(std::string s1, std::string s2) {\n        // Write your solution here\n        return 0;\n    }\n};`,
      C: `int ${m}(char* s1, char* s2) {\n    // Write your solution here\n    return 0;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(s1, s2) {\n        // Write your solution here\n        return 0;\n    }\n}`
    };
  }

  if (arch === 'INT_TO_INT') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, n: int) -> int:\n        # Write your solution here\n        return 0\n`,
      CPP: `class Solution {\npublic:\n    int ${m}(int n) {\n        // Write your solution here\n        return 0;\n    }\n};`,
      C: `int ${m}(int n) {\n    // Write your solution here\n    return 0;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(n) {\n        // Write your solution here\n        return 0;\n    }\n}`
    };
  }

  if (arch === 'INT_TO_BOOL') {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, x: int) -> bool:\n        # Write your solution here\n        return False\n`,
      CPP: `class Solution {\npublic:\n    bool ${m}(int x) {\n        // Write your solution here\n        return false;\n    }\n};`,
      C: `#include <stdbool.h>\n\nbool ${m}(int x) {\n    // Write your solution here\n    return false;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(x) {\n        // Write your solution here\n        return false;\n    }\n}`
    };
  }

  if (arch.includes('LINKED_LIST')) {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, head):\n        # Write your solution here\n        return head\n`,
      CPP: `class Solution {\npublic:\n    ListNode* ${m}(ListNode* head) {\n        // Write your solution here\n        return head;\n    }\n};`,
      C: `struct ListNode* ${m}(struct ListNode* head) {\n    // Write your solution here\n    return head;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(head) {\n        // Write your solution here\n        return head;\n    }\n}`
    };
  }

  if (arch.includes('TREE')) {
    return {
      JAVA: p.starterCode,
      PYTHON: `class Solution:\n    def ${m}(self, root):\n        # Write your solution here\n        return 0\n`,
      CPP: `class Solution {\npublic:\n    int ${m}(TreeNode* root) {\n        // Write your solution here\n        return 0;\n    }\n};`,
      C: `int ${m}(struct TreeNode* root) {\n    // Write your solution here\n    return 0;\n}`,
      JAVASCRIPT: `class Solution {\n    ${m}(root) {\n        // Write your solution here\n        return 0;\n    }\n}`
    };
  }

  // Default fallback
  return {
    JAVA: p.starterCode,
    PYTHON: `class Solution:\n    def solve(self, *args):\n        # Write your solution here\n        pass\n`,
    CPP: `class Solution {\npublic:\n    void solve() {\n        // Write your solution here\n    }\n};`,
    C: `void solve() {\n    // Write your solution here\n}`,
    JAVASCRIPT: `class Solution {\n    solve(...args) {\n        // Write your solution here\n    }\n}`
  };
}

module.exports = { generateStarterTemplatesJs };
