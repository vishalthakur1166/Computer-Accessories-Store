package com.billingSytsem.Repositories;

import java.util.Optional;

import org.springframework.data.repository.CrudRepository;

import com.billingSytsem.Entities.ItemsEntity;

public interface ItemRepository extends CrudRepository<ItemsEntity,Long> {
	
	
	Optional<ItemsEntity>findByItemId(String id);
	
	Integer countByCategoryId(Long id);

}
