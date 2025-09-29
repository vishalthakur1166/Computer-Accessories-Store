package com.billingSytsem.Services;

import java.util.List;

import com.billingSytsem.io.CategoryRequest;
import com.billingSytsem.io.CategoryResponse;

public interface CategoryService {
	
	CategoryResponse add(CategoryRequest request);
	
	List <CategoryResponse> read();
	
	void delete(String categoryId);

}
