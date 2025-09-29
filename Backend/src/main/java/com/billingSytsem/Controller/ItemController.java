package com.billingSytsem.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.billingSytsem.Services.ItemService;
import com.billingSytsem.io.ItemRequest;
import com.billingSytsem.io.ItemResponse;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
public class ItemController {
	
	
	private final ItemService itemService;
	
	private final ObjectMapper objectMapper = new ObjectMapper();
	
	// ✅ Add Item (with image)
    @PostMapping("/admin/items")
    public ItemResponse addItem(
            @RequestPart("item") String itemString,
            @RequestPart("file") MultipartFile file)
    {

        try {
            // Convert JSON string → ItemRequest
            ItemRequest itemRequest = objectMapper.readValue(itemString, ItemRequest.class);

            // Call service
            return itemService.add(itemRequest, file);

        } catch (JsonProcessingException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, 
                    "Error occurred while processing request", ex);
        }
    }
    
    
    // ✅ Fetch all items
    @GetMapping("/items")
    public List<ItemResponse> fetchItems() {
        return itemService.fetchItems();
    }
    
    
 // ✅ Delete item
    @DeleteMapping("/admin/items/{itemId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteItem(@PathVariable String itemId) {
        itemService.deleteitem(itemId);
    }
    
     
    
    
    
    
}


