package com.billingSytsem.ServicesImp;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.billingSytsem.Entities.CategoryEntity;
import com.billingSytsem.Entities.ItemsEntity;
import com.billingSytsem.Repositories.CategoryRepository;
import com.billingSytsem.Repositories.ItemRepository;
import com.billingSytsem.Services.FileUploadService;
import com.billingSytsem.Services.ItemService;
import com.billingSytsem.io.ItemRequest;
import com.billingSytsem.io.ItemResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ItemServiceImp implements ItemService {

    private final FileUploadService fileUploadService;
    private final CategoryRepository categoryRepository;
    private final ItemRepository itemRepository;

    @Override
    public ItemResponse add(ItemRequest request, MultipartFile file) {
        // ✅ Upload the file to local /uploads folder
        String imgPath = fileUploadService.uploadFile(file);

        // ✅ Convert request -> entity
        ItemsEntity newItem = convertToEntity(request);

        // ✅ Fetch existing category
        CategoryEntity existingCategory = categoryRepository.findByCategoryId(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found: " + request.getCategoryId()));

        // ✅ Link category & file
        newItem.setCategory(existingCategory);
        newItem.setImg_Url(imgPath);

        // ✅ Save to DB
        newItem = itemRepository.save(newItem);

        return convertToResponse(newItem);
    }

    @Override
    public List<ItemResponse> fetchItems() {
        Iterable<ItemsEntity> items = itemRepository.findAll();
        return StreamSupport.stream(items.spliterator(), false)
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteitem(String itemId) {
        ItemsEntity existingItem = itemRepository.findByItemId(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found: " + itemId));
        itemRepository.delete(existingItem);
    }

    // --- Helpers ---
    private ItemsEntity convertToEntity(ItemRequest request) {
        return ItemsEntity.builder()
                .itemId(UUID.randomUUID().toString())
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .build();
    }

    private ItemResponse convertToResponse(ItemsEntity entity) {
        return ItemResponse.builder()
                .itemId(entity.getItemId())
                .name(entity.getName())
                .description(entity.getDescription())
                .price(entity.getPrice())
                .imgUrl(entity.getImg_Url())
                .categoryId(entity.getCategory().getCategoryId())  // ✅ add this
                .categoryName(entity.getCategory().getName())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }

}
