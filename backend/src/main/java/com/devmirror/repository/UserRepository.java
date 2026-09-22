package com.devmirror.repository;

import com.devmirror.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Spring Data JPA repository for {@link User} entity persistence operations.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Checks if a user already exists with the given email.
     *
     * @param email Email address to verify
     * @return true if an account exists with this email, false otherwise
     */
    boolean existsByEmail(String email);

    /**
     * Finds a user by their email address.
     *
     * @param email Email address of the user
     * @return Optional containing the User if found, or empty
     */
    Optional<User> findByEmail(String email);
}
