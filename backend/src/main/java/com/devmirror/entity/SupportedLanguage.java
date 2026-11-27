package com.devmirror.entity;

import java.util.Arrays;
import java.util.Optional;

/**
 * Enumeration representing the programming languages supported by the DevMirror code execution engine.
 * Maps exact logical identifiers (JAVA, PYTHON, CPP, C, JAVASCRIPT) to their official display names,
 * Monaco editor modes, and standard source file names.
 */
public enum SupportedLanguage {
    JAVA("JAVA", "Java 17", "java", "Main.java"),
    PYTHON("PYTHON", "Python 3", "python", "main.py"),
    CPP("CPP", "C++17", "cpp", "main.cpp"),
    C("C", "C", "c", "main.c"),
    JAVASCRIPT("JAVASCRIPT", "JavaScript", "javascript", "main.js");

    private final String identifier;
    private final String displayName;
    private final String monacoLanguage;
    private final String sourceFileName;

    SupportedLanguage(String identifier, String displayName, String monacoLanguage, String sourceFileName) {
        this.identifier = identifier;
        this.displayName = displayName;
        this.monacoLanguage = monacoLanguage;
        this.sourceFileName = sourceFileName;
    }

    public String getIdentifier() {
        return identifier;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getMonacoLanguage() {
        return monacoLanguage;
    }

    public String getSourceFileName() {
        return sourceFileName;
    }

    /**
     * Resolves a case-insensitive language string (including common aliases) to a {@link SupportedLanguage}.
     *
     * @param value language name, identifier, or alias
     * @return matching SupportedLanguage
     * @throws IllegalArgumentException if the language is null, blank, or unsupported
     */
    public static SupportedLanguage from(String value) {
        return find(value).orElseThrow(() -> new IllegalArgumentException("Unsupported programming language: " + value));
    }

    /**
     * Attempts to find a matching {@link SupportedLanguage} for the given input.
     *
     * @param value language name, identifier, or alias
     * @return Optional containing the matching SupportedLanguage, or empty if unsupported
     */
    public static Optional<SupportedLanguage> find(String value) {
        if (value == null || value.isBlank()) {
            return Optional.empty();
        }

        String normalized = value.trim().toUpperCase().replaceAll("[\\s_-]+", "");

        return switch (normalized) {
            case "JAVA", "JAVA17" -> Optional.of(JAVA);
            case "PYTHON", "PYTHON3", "PY" -> Optional.of(PYTHON);
            case "CPP", "C++", "C++17", "CPP17", "CXX" -> Optional.of(CPP);
            case "C", "C11" -> Optional.of(C);
            case "JAVASCRIPT", "JS", "NODE", "NODEJS" -> Optional.of(JAVASCRIPT);
            default -> Arrays.stream(values())
                    .filter(lang -> lang.name().equalsIgnoreCase(normalized) ||
                            lang.getDisplayName().replaceAll("[\\s_-]+", "").equalsIgnoreCase(normalized))
                    .findFirst();
        };
    }

    /**
     * Checks if the given language string is supported.
     *
     * @param value language string
     * @return true if supported, false otherwise
     */
    public static boolean isSupported(String value) {
        return find(value).isPresent();
    }
}
