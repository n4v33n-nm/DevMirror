package com.devmirror.service;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

/**
 * Deterministic output comparator for test case evaluation.
 * Compares actual program output against expected output by:
 * - Handling trailing newline differences (\r\n vs \n)
 * - Ignoring harmless trailing whitespace per line and trailing empty lines
 * - Preserving meaningful internal tokens, whitespace, case sensitivity, and numerical values
 */
@Component
public class OutputComparator {

    /**
     * Compares expected and actual output deterministically.
     *
     * @param expected expected output defined in the test case
     * @param actual   actual output captured from the program execution
     * @return true if output matches according to comparison rules, false otherwise
     */
    public boolean compare(String expected, String actual) {
        if (expected == null && actual == null) {
            return true;
        }
        if (expected == null || actual == null) {
            return false;
        }

        String normExpected = normalize(expected);
        String normActual = normalize(actual);

        return normExpected.equals(normActual);
    }

    /**
     * Normalizes output by normalizing newlines, stripping trailing whitespace from each line,
     * and trimming trailing empty lines.
     */
    public String normalize(String output) {
        if (output == null || output.isEmpty()) {
            return "";
        }

        // Unify line separators
        String unified = output.replace("\r\n", "\n").replace('\r', '\n');
        String[] lines = unified.split("\n", -1);

        List<String> trimmedLines = new ArrayList<>(lines.length);
        for (String line : lines) {
            trimmedLines.add(line.stripTrailing());
        }

        // Remove trailing empty lines
        int lastNonEmpty = trimmedLines.size() - 1;
        while (lastNonEmpty >= 0 && trimmedLines.get(lastNonEmpty).isEmpty()) {
            lastNonEmpty--;
        }

        if (lastNonEmpty < 0) {
            return "";
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i <= lastNonEmpty; i++) {
            sb.append(trimmedLines.get(i));
            if (i < lastNonEmpty) {
                sb.append("\n");
            }
        }
        return sb.toString();
    }
}
