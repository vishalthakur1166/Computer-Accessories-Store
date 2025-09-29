package com.billingSytsem.Repositories;

import java.util.Optional;

import org.springframework.data.repository.CrudRepository;

import com.billingSytsem.Entities.UserEntity;

public interface UserRepository extends CrudRepository<UserEntity, Long> {
	
	Optional<UserEntity> findByEmail(String Email);
	
	Optional<UserEntity> findByUserId(String userId);

}
