package com.billingSytsem.Repositories;

import java.util.Optional;

import org.springframework.data.repository.CrudRepository;

import com.billingSytsem.Entities.CategoryEntity;

public interface CategoryRepository extends CrudRepository<CategoryEntity, Long> {
	
	Optional<CategoryEntity>findByCategoryId(String categoryId);

}
