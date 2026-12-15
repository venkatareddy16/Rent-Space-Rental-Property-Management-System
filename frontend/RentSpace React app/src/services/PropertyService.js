
import API from './api';

// ADMIN: Get all properties
export const getAllProperties = () => {
    return API.get('/rentproperty/get');
};

// USER / ADMIN: Get property by ID
export const getPropertyById = (id) => {
    return API.get(`/rentproperty/get/id/${id}`);
};

// USER: Get own properties
// ADMIN: Get properties belonging to a particular user
export const getPropertiesByUserId = (userId) => {
    return API.get(`/rentproperty/get/user/${userId}`);
};

// ADMIN: Search property by name
export const getPropertyByName = (name) => {
    return API.get(
        `/rentproperty/get/pname/${encodeURIComponent(name)}`
    );
};

// ADMIN: Search properties by type
export const getPropertiesByType = (type) => {
    return API.get(
        `/rentproperty/get/ptype/${encodeURIComponent(type)}`
    );
};

// USER: Add property
export const addProperty = (propertyData) => {
    return API.post('/rentproperty/save', propertyData);
};

// USER: Update own property
export const updateProperty = (id, propertyData) => {
    return API.put(`/rentproperty/update/${id}`, propertyData);
};

// ADMIN: Update property availability
export const partialUpdateProperty = (id, availabilityStatus) => {
    return API.patch(
        `/rentproperty/parupdate/${id}`,
        null,
        {
            params: {
                availabilityStatus: availabilityStatus
            }
        }
    );
};

// ADMIN: Delete property
export const deleteProperty = (id) => {
    return API.delete(`/rentproperty/delete/${id}`);
};
