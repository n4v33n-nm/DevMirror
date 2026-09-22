package com.devmirror.service.impl;

import com.devmirror.dto.UserResponse;
import com.devmirror.entity.User;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.repository.UserRepository;
import com.devmirror.service.UserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Implementation of {@link UserService} managing user profile queries from PostgreSQL.
 */
@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getCurrentUserProfile(String email) {
        if (email == null || email.isBlank()) {
            throw new ResourceNotFoundException("User identity not found in security context");
        }

        User user = userRepository.findByEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));

        return UserResponse.fromUser(user);
    }
}
