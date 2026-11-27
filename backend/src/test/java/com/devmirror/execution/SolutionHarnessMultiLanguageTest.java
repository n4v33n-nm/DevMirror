package com.devmirror.execution;

import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class SolutionHarnessMultiLanguageTest {

    private SolutionHarness harness;

    @BeforeEach
    void setUp() {
        harness = new SolutionHarness();
    }

    private Problem createProblem(String title) {
        return new Problem(
                title,
                "Description for " + title,
                Difficulty.EASY,
                Category.ARRAY,
                "Java",
                "starter code",
                "constraints"
        );
    }

    @Test
    @DisplayName("prepareSourceCode(): Java wraps class Solution with Main method and test harness")
    void prepare_java_twoSum() {
        Problem problem = createProblem("Two Sum");
        String code = "class Solution { public int[] twoSum(int[] nums, int target) { return new int[]{0, 1}; } }";

        String prepared = harness.prepareSourceCode(problem, "JAVA", code);

        assertThat(prepared).contains("class Solution");
        assertThat(prepared).contains("class DevMirrorRunner");
        assertThat(prepared).contains("public static void main(String[] args)");
    }

    @Test
    @DisplayName("prepareSourceCode(): Python wraps class Solution with __main__ runner")
    void prepare_python_twoSum() {
        Problem problem = createProblem("Two Sum");
        String code = "class Solution:\n    def twoSum(self, nums, target):\n        return [0, 1]\n";

        String prepared = harness.prepareSourceCode(problem, "PYTHON", code);

        assertThat(prepared).contains("class Solution");
        assertThat(prepared).contains("if __name__ == '__main__':");
        assertThat(prepared).contains("sys.stdin.read()");
    }

    @Test
    @DisplayName("prepareSourceCode(): C++ wraps class Solution with main() function")
    void prepare_cpp_twoSum() {
        Problem problem = createProblem("Two Sum");
        String code = "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        return {0, 1};\n    }\n};";

        String prepared = harness.prepareSourceCode(problem, "CPP", code);

        assertThat(prepared).contains("class Solution");
        assertThat(prepared).contains("int main()");
        assertThat(prepared).contains("#include <iostream>");
    }

    @Test
    @DisplayName("prepareSourceCode(): C provides harness for C function")
    void prepare_c_twoSum() {
        Problem problem = createProblem("Two Sum");
        String code = "int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n" +
                "    int* res = (int*)malloc(2 * sizeof(int));\n" +
                "    res[0] = 0; res[1] = 1;\n" +
                "    *returnSize = 2;\n" +
                "    return res;\n" +
                "}";

        String prepared = harness.prepareSourceCode(problem, "C", code);

        assertThat(prepared).contains("twoSum");
        assertThat(prepared).contains("int main()");
        assertThat(prepared).contains("#include <stdio.h>");
    }

    @Test
    @DisplayName("prepareSourceCode(): JavaScript wraps class Solution with stdin reader")
    void prepare_js_twoSum() {
        Problem problem = createProblem("Two Sum");
        String code = "class Solution {\n    twoSum(nums, target) {\n        return [0, 1];\n    }\n}";

        String prepared = harness.prepareSourceCode(problem, "JAVASCRIPT", code);

        assertThat(prepared).contains("class Solution");
        assertThat(prepared).contains("fs.readFileSync");
    }

    @Test
    @DisplayName("prepareSourceCode(): Preserves custom standalone main/entrypoints without wrapping")
    void prepare_customEntryPoints() {
        Problem problem = createProblem("Two Sum");

        // Custom Java main
        String javaCustom = "public class Main { public static void main(String[] args) { System.out.println(\"[0,1]\"); } }";
        assertThat(harness.prepareSourceCode(problem, "JAVA", javaCustom)).isEqualTo(javaCustom);

        // Custom Python main
        String pyCustom = "import sys\nif __name__ == '__main__':\n    print('[0,1]')\n";
        assertThat(harness.prepareSourceCode(problem, "PYTHON", pyCustom)).isEqualTo(pyCustom);

        // Custom C++ main
        String cppCustom = "#include <iostream>\nint main() { std::cout << \"[0,1]\" << std::endl; return 0; }";
        assertThat(harness.prepareSourceCode(problem, "CPP", cppCustom)).isEqualTo(cppCustom);

        // Custom JS stdin reader
        String jsCustom = "const fs = require('fs');\nconsole.log('[0,1]');";
        assertThat(harness.prepareSourceCode(problem, "JAVASCRIPT", jsCustom)).isEqualTo(jsCustom);
    }

    @Test
    @DisplayName("prepareSourceCode(): Python Valid Parentheses function return value is correctly captured and stdout isolated")
    void prepare_python_validParentheses() {
        Problem problem = createProblem("Valid Parentheses");
        String code = "class Solution:\n    def isValid(self, s: str) -> bool:\n        print(True)\n        return False\n";

        String prepared = harness.prepareSourceCode(problem, "PYTHON", code);

        assertThat(prepared).contains("class Solution:");
        assertThat(prepared).contains("if __name__ == '__main__':");
        assertThat(prepared).contains("sys.stdout = StringIO()");
        assertThat(prepared).contains("print(\"True\" if res is True else (\"False\" if res is False else str(res)))");
    }

    @Test
    @DisplayName("prepareSourceCode(): Java Valid Parentheses function return value is correctly captured and stdout isolated")
    void prepare_java_validParentheses() {
        Problem problem = createProblem("Valid Parentheses");
        String code = "class Solution { public boolean isValid(String s) { System.out.println(true); return false; } }";

        String prepared = harness.prepareSourceCode(problem, "JAVA", code);

        assertThat(prepared).contains("class Solution");
        assertThat(prepared).contains("class DevMirrorRunner");
        assertThat(prepared).contains("System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));");
        assertThat(prepared).contains("System.out.println(result ? \"True\" : \"False\");");
    }

    @Test
    @DisplayName("prepareSourceCode(): Python Longest Substring captures return value and isolates user print statements")
    void prepare_python_longestSubstring_stdoutIsolated() {
        Problem problem = createProblem("Longest Substring Without Repeating Characters");
        String code = "class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        print(\"hi\")\n        return 0\n";

        String prepared = harness.prepareSourceCode(problem, "PYTHON", code);

        assertThat(prepared).contains("class Solution:");
        assertThat(prepared).contains("if __name__ == '__main__':");
        assertThat(prepared).contains("sys.stdout = StringIO()");
        assertThat(prepared).contains("sol.lengthOfLongestSubstring(s)");
        assertThat(prepared).contains("print(res)");
    }

    @Test
    @DisplayName("prepareSourceCode(): Java Longest Substring captures return value and isolates user println statements")
    void prepare_java_longestSubstring_stdoutIsolated() {
        Problem problem = createProblem("Longest Substring Without Repeating Characters");
        String code = "class Solution { public int lengthOfLongestSubstring(String s) { System.out.println(\"hi\"); return 0; } }";

        String prepared = harness.prepareSourceCode(problem, "JAVA", code);

        assertThat(prepared).contains("class Solution");
        assertThat(prepared).contains("System.setOut(new java.io.PrintStream(new java.io.ByteArrayOutputStream()));");
        assertThat(prepared).contains("System.out.println(length);");
    }

    @Test
    @DisplayName("prepareSourceCode(): C++ Longest Substring captures return value and isolates std::cout statements")
    void prepare_cpp_longestSubstring_stdoutIsolated() {
        Problem problem = createProblem("Longest Substring Without Repeating Characters");
        String code = "class Solution { public: int lengthOfLongestSubstring(string s) { cout << \"hi\"; return 0; } };";

        String prepared = harness.prepareSourceCode(problem, "CPP", code);

        assertThat(prepared).contains("std::streambuf* old_buf = std::cout.rdbuf(ss_buf.rdbuf());");
        assertThat(prepared).contains("std::cout << res << std::endl;");
    }

    @Test
    @DisplayName("prepareSourceCode(): JS Longest Substring captures return value and isolates console.log statements")
    void prepare_js_longestSubstring_stdoutIsolated() {
        Problem problem = createProblem("Longest Substring Without Repeating Characters");
        String code = "class Solution { lengthOfLongestSubstring(s) { console.log('hi'); return 0; } }";

        String prepared = harness.prepareSourceCode(problem, "JAVASCRIPT", code);

        assertThat(prepared).contains("console.log = () => {};");
        assertThat(prepared).contains("_origLog(res);");
    }
}
