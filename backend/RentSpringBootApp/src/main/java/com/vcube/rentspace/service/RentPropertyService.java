package com.vcube.rentspace.service;

import java.util.List;
import java.util.Optional;

import com.vcube.rentspace.model.RentProperty;

public interface RentPropertyService {
	RentProperty createProperty(RentProperty rp);
	
	List<RentProperty> getAllProperties();
	
	RentProperty getPropertyById(Integer id);
	
	Optional<RentProperty> findBypropertyName(String name);
	
	List<RentProperty> findBypropertyType(String ptype);
	
	RentProperty updatePropertyById(RentProperty rp,Integer id);
	
	RentProperty partialUpdateById(String availabilityStatus,Integer id);
	
	String deletePropertyById(Integer id);

	List<RentProperty> getPropertiesByUserId(Integer userId);
}
