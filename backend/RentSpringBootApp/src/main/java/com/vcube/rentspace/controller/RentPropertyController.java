
package com.vcube.rentspace.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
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
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/rentproperty")
public class RentPropertyController {

	@Autowired
	private RentPropertyService rps;
 
	@GetMapping("/hello")
	public String hello() {
		return "Rental Property System Created Successfully";
	}

	// ADMIN: View all properties
	@GetMapping("/get")
	public List<RentProperty> getAllProperties() {
		return rps.getAllProperties();
	}

	// USER: View own property by ID
	// ADMIN: View any property by ID
	@GetMapping("/get/id/{id}")
	public RentProperty getPropertyById(@PathVariable Integer id) {
		return rps.getPropertyById(id);
	}

	// USER: View own properties
	@GetMapping("/get/user/{userId}")
	public List<RentProperty> getPropertiesByUserId(@PathVariable int userId) {
		return rps.getPropertiesByUserId(userId);
	}

	// ADMIN: Search by property name
	@GetMapping("/get/pname/{pname}")
	public Optional<RentProperty> getPropertyByName(@PathVariable String pname) {
		return rps.findBypropertyName(pname);
	}

	// ADMIN: Search by property type
	@GetMapping("/get/ptype/{ptype}")
	public List<RentProperty> findByPropertyType(@PathVariable String ptype) {
		return rps.findBypropertyType(ptype);
	}

	// USER: Add property
	@PostMapping("/save")
	public ResponseEntity<RentProperty> createRentProperty(@RequestBody RentProperty rp) {
		return ResponseEntity.status(HttpStatus.CREATED).body(rps.createProperty(rp));
	}

	// USER: Update own property
	@PutMapping("/update/{id}")
	public RentProperty updateProperty(@RequestBody RentProperty rp, @PathVariable Integer id) {
		return rps.updatePropertyById(rp, id);
	}

	// ADMIN: Update availability
	@PatchMapping("/parupdate/{id}")
	public RentProperty partialUpdateById(@RequestParam String availabilityStatus, @PathVariable Integer id) {
		return rps.partialUpdateById(availabilityStatus, id);
	}

	// ADMIN: Delete property
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<String> deleteProperty(@PathVariable Integer id) {
		String message = rps.deletePropertyById(id);
		return ResponseEntity.ok(message);
	}
}
