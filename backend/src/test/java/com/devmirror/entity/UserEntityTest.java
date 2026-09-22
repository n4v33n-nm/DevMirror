package com.devmirror.entity;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.jdbc.core.JdbcTemplate;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Verification test for {@link User} entity and database table creation.
 */
@DataJpaTest
class UserEntityTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    @DisplayName("Verify 'users' database table is created automatically by Hibernate DDL")
    void shouldConfirmUsersTableExists() {
        // Querying the table verifies that Hibernate created the 'users' table
        Integer count = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM users", Integer.class);
        assertThat(count).isNotNull().isEqualTo(0);
    }

    @Test
    @DisplayName("Verify User entity can be persisted and timestamps are set")
    void shouldPersistAndRetrieveUser() {
        User user = new User("Alice Dev", "alice@example.com", "hashedSecret123");
        User savedUser = entityManager.persistAndFlush(user);

        assertThat(savedUser.getId()).isNotNull();
        assertThat(savedUser.getName()).isEqualTo("Alice Dev");
        assertThat(savedUser.getEmail()).isEqualTo("alice@example.com");
        assertThat(savedUser.getPassword()).isEqualTo("hashedSecret123");
        assertThat(savedUser.getCreatedAt()).isNotNull();
        assertThat(savedUser.getUpdatedAt()).isNotNull();
    }
}
