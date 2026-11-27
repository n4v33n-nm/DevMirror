package com.devmirror.execution.strategy;

import com.devmirror.entity.SupportedLanguage;
import com.devmirror.execution.CodeExecutionStrategy;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CodeExecutionStrategyResolverTest {

    @Mock
    private CodeExecutionStrategy javaStrategy;

    @Mock
    private CodeExecutionStrategy pythonStrategy;

    private CodeExecutionStrategyResolver resolver;

    @BeforeEach
    void setUp() {
        when(javaStrategy.getLanguage()).thenReturn(SupportedLanguage.JAVA);
        when(pythonStrategy.getLanguage()).thenReturn(SupportedLanguage.PYTHON);

        resolver = new CodeExecutionStrategyResolver(List.of(javaStrategy, pythonStrategy));
    }

    @Test
    @DisplayName("resolve(): Successfully resolves registered strategy")
    void resolve_registeredStrategy() {
        assertThat(resolver.resolve(SupportedLanguage.JAVA)).isSameAs(javaStrategy);
        assertThat(resolver.resolve(SupportedLanguage.PYTHON)).isSameAs(pythonStrategy);
    }

    @Test
    @DisplayName("resolve(): Throws IllegalStateException when strategy is missing")
    void resolve_missingStrategy_throws() {
        assertThatThrownBy(() -> resolver.resolve(SupportedLanguage.CPP))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("No execution strategy registered for language: CPP");
    }

    @Test
    @DisplayName("resolve(): Throws IllegalArgumentException when language is null")
    void resolve_nullLanguage_throws() {
        SupportedLanguage nullLanguage = null;
        assertThatThrownBy(() -> resolver.resolve(nullLanguage))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Language must not be null");

        String nullString = null;
        assertThatThrownBy(() -> resolver.resolve(nullString))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Language must not be null");
    }
}
