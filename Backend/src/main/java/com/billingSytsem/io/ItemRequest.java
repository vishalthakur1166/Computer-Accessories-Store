package com.billingSytsem.io;

import java.math.BigDecimal;
import java.sql.Timestamp;

import com.billingSytsem.Entities.CategoryEntity;
import com.billingSytsem.Entities.ItemsEntity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Data
public class ItemRequest {
		
	private String name;
	
	private BigDecimal  price;

    private String description;
    
    private String categoryId;

}
