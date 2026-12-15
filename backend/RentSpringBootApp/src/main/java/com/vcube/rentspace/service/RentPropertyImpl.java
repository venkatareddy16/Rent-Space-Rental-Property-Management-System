
package com.vcube.rentspace.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.vcube.rentspace.exception.ResourceNotFoundException;
import com.vcube.rentspace.model.RentProperty;
import com.vcube.rentspace.model.User;
import com.vcube.rentspace.repo.RentPropertyRepo;
import com.vcube.rentspace.repo.UserRepo;

@Service
public class RentPropertyImpl implements RentPropertyService {

    @Autowired
    private RentPropertyRepo rprepo;

    @Autowired
    private UserRepo urepo;

    // Get currently logged-in user
    private User getLoggedInUser() {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return urepo.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }

    // Check whether logged-in user is ADMIN
    private boolean isAdmin() {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        return authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .anyMatch(role -> role.equals("ROLE_ADMIN"));
    }

    // Check property ownership
    private void checkOwnership(RentProperty property) {
        User loggedInUser = getLoggedInUser();

        if (!property.getUser().getId().equals(loggedInUser.getId())) {
            throw new RuntimeException(
                    "You are not allowed to access this property");
        }
    }

    @Override
    public RentProperty createProperty(RentProperty rp) {

        // Ignore user ID received from frontend
        User loggedInUser = getLoggedInUser();

        rp.setUser(loggedInUser);

        return rprepo.save(rp);
    }

    @Override
    public List<RentProperty> getAllProperties() {
        return rprepo.findAll();
    }

    @Override
    public RentProperty getPropertyById(Integer id) {

        RentProperty property = rprepo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Property not found with ID: " + id));

        // ADMIN can view any property; USER can view only their own
        if (!isAdmin()) {
            checkOwnership(property);
        }

        return property;
    }

    @Override
    public List<RentProperty> getPropertiesByUserId(Integer userId) {

    	 User loggedInUser = getLoggedInUser();

    	    // ADMIN can view any user's properties
    	    if (isAdmin()) {
    	        return rprepo.findByUser_Id(userId);
    	    }

    	    // USER can view only their own properties
    	    if (!loggedInUser.getId().equals(userId)) {
    	        throw new RuntimeException(
    	            "You are not allowed to view another user's properties"
    	        );
    	    }

    	    return rprepo.findByUser_Id(loggedInUser.getId());
    }

    @Override
    public Optional<RentProperty> findBypropertyName(String name) {
        return rprepo.findBypropertyName(name);
    }

    @Override
    public List<RentProperty> findBypropertyType(String ptype) {
        return rprepo.findBypropertyType(ptype);
    }

    @Override
    public RentProperty updatePropertyById(RentProperty rp, Integer id) {

        // This also checks that the USER owns the property
        RentProperty existingProperty = getPropertyById(id);

        existingProperty.setPropertyName(rp.getPropertyName());
        existingProperty.setOwnerName(rp.getOwnerName());
        existingProperty.setAddress(rp.getAddress());
        existingProperty.setPropertyType(rp.getPropertyType());
        existingProperty.setMonthlyRent(rp.getMonthlyRent());

        // Do not allow USER to change availability status
        return rprepo.save(existingProperty);
    }

    @Override
    public RentProperty partialUpdateById(
            String availabilityStatus, Integer id) {

        RentProperty property = getPropertyById(id);

        property.setAvailabilityStatus(availabilityStatus);

        return rprepo.save(property);
    }

    @Override
    public String deletePropertyById(Integer id) {

        RentProperty property = rprepo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Property not found with ID: " + id));

        rprepo.delete(property);

        return "Property deleted successfully";
    }
}
