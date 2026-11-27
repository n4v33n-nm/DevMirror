package com.devmirror.entity;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class SupportedLanguageTest {

    @Test
    @DisplayName("from(): Resolves valid language identifiers case-insensitively")
    void from_validIdentifiers() {
        assertThat(SupportedLanguage.from("java")).isEqualTo(SupportedLanguage.JAVA);
        assertThat(SupportedLanguage.from("JAVA")).isEqualTo(SupportedLanguage.JAVA);
        assertThat(SupportedLanguage.from("python")).isEqualTo(SupportedLanguage.PYTHON);
        assertThat(SupportedLanguage.from("PYTHON")).isEqualTo(SupportedLanguage.PYTHON);
        assertThat(SupportedLanguage.from("cpp")).isEqualTo(SupportedLanguage.CPP);
        assertThat(SupportedLanguage.from("c++")).isEqualTo(SupportedLanguage.CPP);
        assertThat(SupportedLanguage.from("C++")).isEqualTo(SupportedLanguage.CPP);
        assertThat(SupportedLanguage.from("c")).isEqualTo(SupportedLanguage.C);
        assertThat(SupportedLanguage.from("C")).isEqualTo(SupportedLanguage.C);
        assertThat(SupportedLanguage.from("javascript")).isEqualTo(SupportedLanguage.JAVASCRIPT);
        assertThat(SupportedLanguage.from("js")).isEqualTo(SupportedLanguage.JAVASCRIPT);
        assertThat(SupportedLanguage.from("  python  ")).isEqualTo(SupportedLanguage.PYTHON);
    }

    @Test
    @DisplayName("from(): Throws IllegalArgumentException for null, blank, or unsupported language")
    void from_invalidIdentifiers_throws() {
        assertThatThrownBy(() -> SupportedLanguage.from(null))
                .isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> SupportedLanguage.from(""))
                .isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> SupportedLanguage.from("rust"))
                .isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    @DisplayName("isSupported(): Correctly identifies supported and unsupported languages")
    void isSupported_check() {
        assertThat(SupportedLanguage.isSupported("JAVA")).isTrue();
        assertThat(SupportedLanguage.isSupported("python")).isTrue();
        assertThat(SupportedLanguage.isSupported("cpp")).isTrue();
        assertThat(SupportedLanguage.isSupported("c++")).isTrue();
        assertThat(SupportedLanguage.isSupported("c")).isTrue();
        assertThat(SupportedLanguage.isSupported("javascript")).isTrue();
        assertThat(SupportedLanguage.isSupported("js")).isTrue();

        assertThat(SupportedLanguage.isSupported("ruby")).isFalse();
        assertThat(SupportedLanguage.isSupported(null)).isFalse();
        assertThat(SupportedLanguage.isSupported("   ")).isFalse();
    }

    @Test
    @DisplayName("Enum properties: Monaco language and source file names are properly set")
    void enumProperties() {
        assertThat(SupportedLanguage.JAVA.getMonacoLanguage()).isEqualTo("java");
        assertThat(SupportedLanguage.JAVA.getSourceFileName()).isEqualTo("Main.java");

        assertThat(SupportedLanguage.PYTHON.getMonacoLanguage()).isEqualTo("python");
        assertThat(SupportedLanguage.PYTHON.getSourceFileName()).isEqualTo("main.py");

        assertThat(SupportedLanguage.CPP.getMonacoLanguage()).isEqualTo("cpp");
        assertThat(SupportedLanguage.CPP.getSourceFileName()).isEqualTo("main.cpp");

        assertThat(SupportedLanguage.C.getMonacoLanguage()).isEqualTo("c");
        assertThat(SupportedLanguage.C.getSourceFileName()).isEqualTo("main.c");

        assertThat(SupportedLanguage.JAVASCRIPT.getMonacoLanguage()).isEqualTo("javascript");
        assertThat(SupportedLanguage.JAVASCRIPT.getSourceFileName()).isEqualTo("main.js");
    }
}
