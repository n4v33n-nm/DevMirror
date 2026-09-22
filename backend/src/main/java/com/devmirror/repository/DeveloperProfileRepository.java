package com.devmirror.repository;

import com.devmirror.entity.DeveloperProfile;
import com.devmirror.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Spring Data JPA repository for {@link DeveloperProfile} persistence operations.
 */
@Repository
public interface DeveloperProfileRepository extends JpaRepository<DeveloperProfile, Long> {

    /**
     * Finds a developer profile by the associated user ID.
     *
     * @param userId Primary key of the User entity
     * @return Optional containing the DeveloperProfile if present
     */
    Optional<DeveloperProfile> findByUserId(Long userId);

    /**
     * Finds a developer profile by the associated User entity.
     *
     * @param user User entity
     * @return Optional containing the DeveloperProfile if present
     */
    Optional<DeveloperProfile> findByUser(User user);

    /**
     * Checks if a developer profile already exists for the given user ID.
     *
     * @param userId Primary key of the User entity
     * @return true if a profile exists, false otherwise
     */
    boolean existsByUserId(Long userId);
}
