package com.devmirror.execution.strategy;

import com.devmirror.entity.SupportedLanguage;
import com.devmirror.execution.CodeExecutionStrategy;
import org.springframework.stereotype.Component;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

/**
 * Resolver/factory that resolves execution strategy implementations based on programming language.
 * Enforces that user-submitted code is matched to its corresponding secure Docker sandbox strategy.
 */
@Component
public class CodeExecutionStrategyResolver {

    private final Map<SupportedLanguage, CodeExecutionStrategy> strategyMap = new EnumMap<>(SupportedLanguage.class);

    public CodeExecutionStrategyResolver(List<CodeExecutionStrategy> strategies) {
        if (strategies != null) {
            for (CodeExecutionStrategy strategy : strategies) {
                strategyMap.put(strategy.getLanguage(), strategy);
            }
        }
    }

    /**
     * Resolves the execution strategy for a given SupportedLanguage.
     */
    public CodeExecutionStrategy resolve(SupportedLanguage language) {
        if (language == null) {
            throw new IllegalArgumentException("Language must not be null");
        }
        CodeExecutionStrategy strategy = strategyMap.get(language);
        if (strategy == null) {
            throw new IllegalStateException("No execution strategy registered for language: " + language);
        }
        return strategy;
    }

    /**
     * Resolves the execution strategy from a raw language string.
     */
    public CodeExecutionStrategy resolve(String languageStr) {
        if (languageStr == null) {
            throw new IllegalArgumentException("Language must not be null");
        }
        SupportedLanguage language = SupportedLanguage.from(languageStr);
        return resolve(language);
    }

    /**
     * Checks if an execution strategy exists and is supported for the given language string.
     */
    public boolean isSupported(String languageStr) {
        return SupportedLanguage.find(languageStr)
                .map(strategyMap::containsKey)
                .orElse(false);
    }
}
