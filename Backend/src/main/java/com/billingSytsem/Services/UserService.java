package com.billingSytsem.Services;

import java.util.List;

import com.billingSytsem.io.UserRequest;
import com.billingSytsem.io.UserResponse;

public interface UserService {
	UserResponse createUser(UserRequest request);

	String getUserRole(String email);

	List<UserResponse> readUsers();

	void deleteUser(String id);


}
