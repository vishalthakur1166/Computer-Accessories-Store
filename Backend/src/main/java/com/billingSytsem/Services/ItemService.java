package com.billingSytsem.Services;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.billingSytsem.io.ItemRequest;
import com.billingSytsem.io.ItemResponse;

public interface ItemService {
	
	ItemResponse add(ItemRequest request , MultipartFile file); 


	List<ItemResponse> fetchItems();

	
	void deleteitem(String itemId); 





}


