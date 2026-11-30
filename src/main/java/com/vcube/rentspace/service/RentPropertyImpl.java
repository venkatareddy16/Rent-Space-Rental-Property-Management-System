package com.vcube.rentspace.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vcube.rentspace.exception.ResourceNotFoundException;
import com.vcube.rentspace.model.RentProperty;
import com.vcube.rentspace.repo.RentPropertyRepo;

@Service
public class RentPropertyImpl implements RentPropertyService {

	@Autowired
	RentPropertyRepo rprepo;

	@Override
	public RentProperty createProperty(RentProperty rp) {
		return rprepo.save(rp);
	}

	@Override
	public List<RentProperty> getAllProperties() {
		return rprepo.findAll();
	}

	@Override
	public RentProperty getPropertyById(Integer id) {
		return rprepo.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Property not found with ID: " + id));
	}

	@Override
	public Optional<RentProperty> findBypropertyName(String name) {
		return rprepo.findBypropertyName(name);
	}

	@Override
	public RentProperty updatePropertyById(RentProperty rp, Integer id) {
		RentProperty rep = getPropertyById(id);
		rep.setPropertyName(rp.getPropertyName());
		rep.setOwnerName(rp.getOwnerName());
		rep.setAddress(rp.getAddress());
		rep.setPropertyType(rp.getPropertyType());
		rep.setMonthlyRent(rp.getMonthlyRent());
		rep.setAvailabilityStatus(rp.getAvailabilityStatus());

		return rprepo.save(rep);
	}

	@Override
	public String deletePropertyById(Integer id) {
		rprepo.deleteById(id);
		return "property deleted successfully";
	}

	@Override
	public List<RentProperty> findBypropertyType(String ptype) {
		return rprepo.findBypropertyType(ptype);
	}

	@Override
	public RentProperty partialUpdateById(String availabilityStatus, Integer id) {
		RentProperty rep = getPropertyById(id);

		rep.setAvailabilityStatus(availabilityStatus);

		return rprepo.save(rep);
	}

}
