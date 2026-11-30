
# RentSpace - Online Rental Property Management System

## About the Project

RentSpace is a REST API-based application developed using Java and Spring Boot. It is designed to manage rental property information, allowing users to perform basic property management operations.

## Technologies Used

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST API
- Postman

## Features

- Add new rental properties.
- Retrieve all rental properties.
- Retrieve rental property by ID.
- Update existing rental property details.
- Delete rental property details.

## Entity Details

The application currently manages rental property information with the following fields:

| Field | Description |
|---|---|
| propertyName | Name of the property |
| ownerName | Property owner's name |
| address | Property location |
| propertyType | Type of property |
| monthlyRent | Monthly rental amount |
| availabilityStatus | Property availability |

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /rentproperty | Add a new property |
| GET | /rentproperty | Get all properties |
| GET | /rentproperty/{id} | Get property by ID |
| PUT | /rentproperty/{id} | Update property |
| DELETE | /rentproperty/{id} | Delete property |

## How to Run the Project

1. Clone the repository.
2. Open the project in Eclipse or IntelliJ IDEA.
3. Configure MySQL database settings in `application.properties`.
4. Update database username and password.
5. Run the Spring Boot application.
6. Test REST APIs using Postman.

## Project Structure

- Controller - Handles incoming REST API requests.
- Service - Contains business logic.
- Repository - Handles database operations.
- Entity - Defines rental property details.

## Future Enhancements

- Add more property management features.
- Integrate a React frontend.
- Extend the application with additional modules.

## Author

Venkata Reddy

GitHub: https://github.com/venkatareddy16

