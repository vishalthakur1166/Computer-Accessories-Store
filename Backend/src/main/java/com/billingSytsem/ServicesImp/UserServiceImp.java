package com.billingSytsem.ServicesImp;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.billingSytsem.Entities.UserEntity;
import com.billingSytsem.Repositories.UserRepository;
import com.billingSytsem.Services.UserService;
import com.billingSytsem.io.UserRequest;
import com.billingSytsem.io.UserResponse;

import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor
public class UserServiceImp implements UserService {

	
	private final UserRepository userRepo;
	
	private final PasswordEncoder passwordEncoder;
	
	
	
	@Override
	public UserResponse createUser(UserRequest request) {
	    UserEntity newUser = convertToEntity(request);
	    newUser = userRepo.save(newUser);
	    return convertToResponse(newUser);
	}


	private UserEntity convertToEntity(UserRequest request) {
	    return UserEntity.builder()
	            .userId(UUID.randomUUID().toString())                   // generate unique ID
	            .email(request.getEmail())                              // set email
	            .password(passwordEncoder.encode(request.getPassword()))// encrypt password
	            .role(request.getRole().toUpperCase())                  // save role in uppercase
	            .name(request.getName())                                // set name
	            .build();
	}


	private UserResponse convertToResponse(UserEntity newUser) {
	    return UserResponse.builder()
	            .name(newUser.getName())               // map name
	            .email(newUser.getEmail())             // map email
	            .userId(newUser.getUserId())           // map userId
	            .createdAt(newUser.getCreatedAt())     // map createdAt
	            .updatedAt(newUser.getUpdatedAt())     // map updatedAt
	            .role(newUser.getRole())               // map role
	            .build();
	}



	@Override
	public String getUserRole(String email) {
	    UserEntity existingUser = userRepo.findByEmail(email)
	            .orElseThrow(() -> new UsernameNotFoundException("User not found for the email: " + email));

	    return existingUser.getRole();
	}

	@Override
	public List<UserResponse> readUsers() {
	    return StreamSupport.stream(userRepo.findAll().spliterator(), false)
	            .map(this::convertToResponse)
	            .collect(Collectors.toList());
	}


	@Override
	public void deleteUser(String id) {
	    UserEntity existingUser = userRepo.findByUserId(id)
	            .orElseThrow(() -> new UsernameNotFoundException("User not found"));

	    userRepo.delete(existingUser);
	}


}
