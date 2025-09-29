package com.billingSytsem.ServicesImp;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import org.springframework.stereotype.Service;

import com.billingSytsem.Entities.CategoryEntity;
import com.billingSytsem.Repositories.CategoryRepository;
import com.billingSytsem.Repositories.ItemRepository;
import com.billingSytsem.Services.CategoryService;
import com.billingSytsem.io.CategoryRequest;
import com.billingSytsem.io.CategoryResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoryServiceImp implements CategoryService {
	
	private final CategoryRepository CategoryRepo; 
	
	private final ItemRepository itemRepo;

	@Override
	public CategoryResponse add(CategoryRequest request) {
		
	 CategoryEntity newCategory	=convertToEntity(request);
	 
	 newCategory = CategoryRepo.save(newCategory);
	 
	 return convertToResponse(newCategory);
	 
	}

	
	
	private CategoryResponse convertToResponse(CategoryEntity newCategory) {
		Integer itemsCount = itemRepo.countByCategoryId(newCategory.getId());
	    return CategoryResponse.builder()
	            .categoryId(newCategory.getCategoryId())
	            .name(newCategory.getName())
	            .description(newCategory.getDescription())
	            .bgcolor(newCategory.getBgcolor())
	            .imgUrl(newCategory.getImgUrl())
	            .createdAt(newCategory.getCreatedAt())
	            .updatedAt(newCategory.getUpdatedAt())
	            .items(itemsCount)
	            .build();
	    		
	}

	
	
	
	private CategoryEntity convertToEntity(CategoryRequest request) {
	    return CategoryEntity.builder()
	            .categoryId(UUID.randomUUID().toString())
	            .name(request.getName())
	            .description(request.getDescription())
	            .bgcolor(request.getBgcolor())
	            .build();
	}


	@Override
	public List<CategoryResponse> read() {
	    return StreamSupport.stream(CategoryRepo.findAll().spliterator(), false)
	            .map(this::convertToResponse)
	            .collect(Collectors.toList());
	}



	@Override
	public void delete(String categoryId) {
	    CategoryEntity existingCategory = CategoryRepo.findByCategoryId(categoryId)
	            .orElseThrow(() -> new RuntimeException("Category not found: " + categoryId));

	    CategoryRepo.delete(existingCategory);
	}

}
