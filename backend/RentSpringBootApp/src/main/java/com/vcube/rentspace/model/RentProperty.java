package com.vcube.rentspace.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "RentProperty")
@Setter
@Getter
public class RentProperty {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int propertyId;

	private String propertyName;
	private String ownerName;
	private String address;
	private String propertyType;
	private double monthlyRent;
	private String availabilityStatus;

	@ManyToOne
	@JoinColumn(name = "user_id",referencedColumnName="Id", nullable = false)
	private User user;

}
