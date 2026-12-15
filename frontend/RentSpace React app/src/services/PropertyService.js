
import API from './api';

// Get all properties (ADMIN)
export const getAllProperties = () =>
    API.get('/rentproperty/get');

// Get property by ID
export const getPropertyById = (id) =>
    API.get(`/rentproperty/get/id/${id}`);

// Get properties by USER ID (USER)
export const getPropertiesByUserId = (userId) =>
    API.get(`/rentproperty/get/user/${userId}`);

// Search property by name (ADMIN)
export const getPropertyByName = (name) =>
    API.get(`/rentproperty/get/pname/${name}`);

// Search properties by type (ADMIN)
export const getPropertiesByType = (type) =>
    API.get(`/rentproperty/get/ptype/${type}`);

// Add property (USER)
export const addProperty = (propertyData) =>
    API.post('/rentproperty/save', propertyData);

// Update property (USER)
export const updateProperty = (id, propertyData) =>
    API.put(`/rentproperty/update/${id}`, propertyData);

// Update availability (ADMIN)
export const partialUpdateProperty = (id, availabilityStatus) =>
    API.patch(
        `/rentproperty/parupdate/${id}`,
        null,
        {
            params: { availabilityStatus }
        }
    );

// Delete property (ADMIN)
export const deleteProperty = (id) =>
    API.delete(`/rentproperty/delete/${id}`);
