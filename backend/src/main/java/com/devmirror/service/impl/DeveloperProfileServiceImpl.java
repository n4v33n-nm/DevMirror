package com.devmirror.service.impl;

import com.devmirror.dto.CreateDeveloperProfileRequest;
import com.devmirror.dto.DeveloperProfileResponse;
import com.devmirror.dto.UpdateDeveloperProfileRequest;
import com.devmirror.entity.DeveloperProfile;
import com.devmirror.entity.User;
import com.devmirror.exception.ProfileAlreadyExistsException;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.repository.DeveloperProfileRepository;
import com.devmirror.repository.UserRepository;
import com.devmirror.service.DeveloperProfileService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Implementation of {@link DeveloperProfileService} managing developer profiles in PostgreSQL.
 */
@Service
public class DeveloperProfileServiceImpl implements DeveloperProfileService {

    private final DeveloperProfileRepository developerProfileRepository;
    private final UserRepository userRepository;

    public DeveloperProfileServiceImpl(
            DeveloperProfileRepository developerProfileRepository,
            UserRepository userRepository
    ) {
        this.developerProfileRepository = developerProfileRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public DeveloperProfileResponse createProfile(String userEmail, CreateDeveloperProfileRequest request) {
        User user = findUserByEmail(userEmail);

        if (developerProfileRepository.existsByUserId(user.getId())) {
            throw new ProfileAlreadyExistsException("A developer profile already exists for user: " + userEmail);
        }

        DeveloperProfile profile = new DeveloperProfile(
                user,
                request.getPrimaryLanguage().trim(),
                request.getExperienceLevel().trim(),
                request.getBio() != null ? request.getBio().trim() : null,
                request.getGithubUsername() != null ? request.getGithubUsername().trim() : null
        );

        profile = developerProfileRepository.save(profile);
        return DeveloperProfileResponse.fromProfile(profile);
    }

    @Override
    @Transactional(readOnly = true)
    public DeveloperProfileResponse getProfile(String userEmail) {
        User user = findUserByEmail(userEmail);

        DeveloperProfile profile = developerProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Developer profile not found for user: " + userEmail));

        return DeveloperProfileResponse.fromProfile(profile);
    }

    @Override
    @Transactional
    public DeveloperProfileResponse updateProfile(String userEmail, UpdateDeveloperProfileRequest request) {
        User user = findUserByEmail(userEmail);

        DeveloperProfile profile = developerProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Developer profile not found for user: " + userEmail));

        profile.setPrimaryLanguage(request.getPrimaryLanguage().trim());
        profile.setExperienceLevel(request.getExperienceLevel().trim());
        profile.setBio(request.getBio() != null ? request.getBio().trim() : null);
        profile.setGithubUsername(request.getGithubUsername() != null ? request.getGithubUsername().trim() : null);

        profile = developerProfileRepository.save(profile);
        return DeveloperProfileResponse.fromProfile(profile);
    }

    private User findUserByEmail(String email) {
        if (email == null || email.isBlank()) {
            throw new ResourceNotFoundException("User identity not found in security context");
        }
        return userRepository.findByEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }
}
