package com.vcube.rentspace.repo;


import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vcube.rentspace.model.RentProperty;

@Repository
public interface RentPropertyRepo extends JpaRepository<RentProperty,Integer> {
	Optional<RentProperty> findBypropertyName(String name);
	
	List<RentProperty> findBypropertyType(String ptype);
	
	List<RentProperty> findByUser_Id(int userId);
	
	
}
