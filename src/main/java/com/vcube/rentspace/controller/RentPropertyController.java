package com.vcube.rentspace.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vcube.rentspace.model.RentProperty;
import com.vcube.rentspace.service.RentPropertyService;

@RestController
@RequestMapping("/rentproperty")
public class RentPropertyController {
	
	@Autowired
	RentPropertyService rps;
	
	@GetMapping("/hello")
	String hello() {
		return "Rental Property System Created Successfully";
	}
	
	@GetMapping("/get")
	List<RentProperty> getAllProperties(){
		return rps.getAllProperties();
	}
	
	@GetMapping("/get/id/{id}")
	RentProperty getPropertyById(@PathVariable Integer id){
		return rps.getPropertyById(id);
	}
	
	@GetMapping("/get/pname/{pname}")
	Optional<RentProperty> getPropertyByName(@PathVariable String pname){
		return rps.findBypropertyName(pname);
	}
	
	@GetMapping("/get/ptype/{ptype}")
	List<RentProperty> findBypropertyType(@PathVariable String ptype){
		return rps.findBypropertyType(ptype);
	}
	
	@PutMapping("update/{id}")
	RentProperty updateProperty(@RequestBody RentProperty rp,@PathVariable Integer id){
		return rps.updatePropertyById(rp, id);
	}
	
	@PatchMapping("parupdate/{id}")
	RentProperty partialUpdateById(@RequestParam String availabilityStatus,@PathVariable Integer id) {
		return rps.partialUpdateById(availabilityStatus, id);
	}

	@PostMapping("/save")
	ResponseEntity<RentProperty> createRentProperty(@RequestBody RentProperty rp){
		return ResponseEntity.status(HttpStatus.CREATED).body(rps.createProperty(rp));
	}
	
	@DeleteMapping("delete/{id}")
	ResponseEntity<String> deleteProperty(@PathVariable Integer id) {
		return ResponseEntity.status(HttpStatus.NO_CONTENT).body(rps.deletePropertyById(id));
	}
	
	
}
