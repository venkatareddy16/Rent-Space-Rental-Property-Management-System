# RentSpace - Online Rental Property Management System

## About the Project

RentSpace is a REST API-based application developed using Java and Spring Boot. It is designed to manage rental property information by providing CRUD (Create, Read, Update, Delete) operations.

The application follows a layered architecture with Controller, Service, Repository, Model, and Exception Handling layers.

## Technologies Used

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST API
- Postman
- Eclipse IDE

## Features

- Add new rental property details.
- Retrieve all rental properties.
- Retrieve rental property by ID.
- Update existing rental property details.
- Delete rental property details.
- Handle exceptions globally.
- Return structured error responses.

## Entity Details

### RentProperty

| Field | Description |
|---|---|
| p_id | Primary key of the property |
| propertyName | Name of the property |
| ownerName | Property owner's name |
| address | Property address |
| propertyType | Type of property |
| monthlyRent | Monthly rental amount |
| availabilityStatus | Property availability status |

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /rentproperty | Add a new property |
| GET | /rentproperty | Retrieve all properties |
| GET | /rentproperty/{id} | Retrieve property by ID |
| PUT | /rentproperty/{id} | Update property details |
| DELETE | /rentproperty/{id} | Delete property |

## Project Structure

```text
com.vcube.rentspace
│
├── RentSpaceApplication.java
│
├── controller
│   └── RentPropertyController.java
│
├── exception
│   ├── ErrorResponse.java
│   ├── GlobalExceptionHandler.java
│   └── ResourceNotFoundException.java
│
├── model
│   └── RentProperty.java
│
├── repo
│   └── RentPropertyRepo.java
│
└── service
    ├── RentPropertyImpl.java
    └── RentPropertyService.java
```

## Application Configuration

The application uses the following configuration in `application.properties`:

```properties
spring.application.name=rentspace

# Server Configuration
server.port=7777

# Database Configuration
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.url=jdbc:mysql://localhost:3306/sbdata
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

## Database Configuration Details

- Database: MySQL
- Database Name: sbdata
- Server Port: 7777
- Hibernate DDL Auto: update
- Show SQL: true

## Exception Handling

The application implements centralized exception handling using:

- **ResourceNotFoundException:** Handles property records that are not found.
- **GlobalExceptionHandler:** Handles exceptions globally.
- **ErrorResponse:** Provides structured error responses.

## How to Run the Project

1. Clone the repository.
2. Import the project into Eclipse IDE as a Maven project.
3. Create the MySQL database named `sbdata`.
4. Configure database username and password in `application.properties`.
5. Run `RentSpaceApplication.java`.
6. Access the application on port `7777`.
7. Test REST API endpoints using Postman.

## Future Enhancements

- Integrate a React frontend.
- Extend property management functionality.
- Introduce additional modules as the project grows.

## Author

**Venkat Reddy**

GitHub: https://github.com/venkatareddy16
