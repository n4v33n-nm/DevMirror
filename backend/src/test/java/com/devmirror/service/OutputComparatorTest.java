package com.devmirror.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class OutputComparatorTest {

    private OutputComparator comparator;

    @BeforeEach
    void setUp() {
        comparator = new OutputComparator();
    }

    @Test
    @DisplayName("Exact match: identical strings match")
    void compare_exactMatch_returnsTrue() {
        assertThat(comparator.compare("0 1", "0 1")).isTrue();
        assertThat(comparator.compare("hello world", "hello world")).isTrue();
    }

    @Test
    @DisplayName("Trailing newline differences: Windows CRLF and UNIX LF match")
    void compare_trailingNewlineDifferences_returnsTrue() {
        assertThat(comparator.compare("0 1\n", "0 1")).isTrue();
        assertThat(comparator.compare("0 1\r\n", "0 1\n")).isTrue();
        assertThat(comparator.compare("0 1\n\n\n", "0 1")).isTrue();
        assertThat(comparator.compare("0 1", "0 1\r\n\r\n")).isTrue();
    }

    @Test
    @DisplayName("Trailing spaces: harmless trailing whitespace on lines is ignored")
    void compare_trailingSpaces_returnsTrue() {
        assertThat(comparator.compare("0 1", "0 1   ")).isTrue();
        assertThat(comparator.compare("0 1  \t", "0 1")).isTrue();
        assertThat(comparator.compare("line 1   \nline 2   ", "line 1\nline 2")).isTrue();
    }

    @Test
    @DisplayName("Different output: mismatched values return false")
    void compare_differentOutput_returnsFalse() {
        assertThat(comparator.compare("0 1", "1 0")).isFalse();
        assertThat(comparator.compare("true", "false")).isFalse();
        assertThat(comparator.compare("True", "False")).isFalse();
        assertThat(comparator.compare("5", "-1")).isFalse();
        assertThat(comparator.compare("42", "43")).isFalse();
        assertThat(comparator.compare("0 1", "0 1 2")).isFalse();
    }

    @Test
    @DisplayName("Empty output: empty or blank outputs are handled correctly")
    void compare_emptyOutput_returnsTrueForBothEmpty() {
        assertThat(comparator.compare("", "")).isTrue();
        assertThat(comparator.compare("   \n\n", "")).isTrue();
        assertThat(comparator.compare("", "   \r\n")).isTrue();
        assertThat(comparator.compare(null, null)).isTrue();
        assertThat(comparator.compare("", "0 1")).isFalse();
        assertThat(comparator.compare("0 1", "")).isFalse();
        assertThat(comparator.compare(null, "0 1")).isFalse();
        assertThat(comparator.compare("0 1", null)).isFalse();
    }

    @Test
    @DisplayName("Meaningful internal differences: case sensitivity and internal whitespace preserved")
    void compare_meaningfulDifferences_returnsFalse() {
        // Internal whitespace
        assertThat(comparator.compare("0 1", "0  1")).isFalse();
        // Case sensitivity
        assertThat(comparator.compare("True", "true")).isFalse();
        assertThat(comparator.compare("ABC", "abc")).isFalse();
    }

    @Test
    @DisplayName("Multi-line output: matched properly line by line")
    void compare_multiLineOutput_matchedProperly() {
        String expected = """
                5 4 3 2 1
                Reverse Complete
                """;
        String actual = "5 4 3 2 1   \r\nReverse Complete  \n\n";

        assertThat(comparator.compare(expected, actual)).isTrue();
    }
}
