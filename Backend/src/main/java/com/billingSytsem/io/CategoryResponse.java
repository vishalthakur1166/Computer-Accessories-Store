package com.billingSytsem.io;

import java.sql.Timestamp;

import lombok.Builder;
import lombok.Data;


@Data
@Builder
public class CategoryResponse {
	
	private String categoryId;
		
	private String name;
	
	private String description;
	
	private String bgcolor;
	
	private String imgUrl;
	
	private Timestamp createdAt;

	private Timestamp updatedAt;
	
	private Integer items; 

}
