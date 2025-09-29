package com.billingSytsem.Entities;


import java.sql.Timestamp;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity   							 // this is @Entity annotaion is used for maping this category with Database ............................................
@Data								// this is @Data annotaion is used for lambok basicly it work to reduse the codelike getter and setter  ............................................
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CategoryEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@Column(unique = true)
	private String categoryId;
	
	
	private String name;
	
	private String description;
	
	private String bgcolor;
	
	private String imgUrl;
	
	@CreationTimestamp
	@Column(updatable = false)
	private Timestamp createdAt;
	
	@UpdateTimestamp
	private Timestamp updatedAt;
	
	
	

}
