
import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
    getPropertyById,
    updateProperty
} from '../../services/propertyService';

function UpdateProperty() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const userId = Number(localStorage.getItem('userId'));

    const [propertyId, setPropertyId] = useState(
        searchParams.get('id') || ''
    );

    const [property, setProperty] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLoad = async () => {

        if (!userId || Number.isNaN(userId)) {
            setError('User ID not found. Please login again.');
            return;
        }

        if (!propertyId || Number(propertyId) <= 0) {
            setError('Please enter a valid property ID.');
            return;
        }

        setError('');
        setProperty(null);
        setLoading(true);

        try {

            const response = await getPropertyById(propertyId);
            const data = response.data;

            const ownerId = data.user?.id ?? data.user?.Id;

            if (Number(ownerId) !== userId) {
                setError('You are not allowed to update this property.');
                return;
            }

            setProperty({
                propertyName: data.propertyName || '',
                ownerName: data.ownerName || '',
                address: data.address || '',
                propertyType: data.propertyType || '',
                monthlyRent: data.monthlyRent ?? '',
                availabilityStatus: data.availabilityStatus || 'Available'
            });

        } catch (err) {

            console.error('Load Property Error:', err.response?.data || err);

            setProperty(null);

            setError(
                err.response?.data?.message ||
                'Unable to load property.'
            );

        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {

        setProperty({
            ...property,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!property || !propertyId) {
            setError('Please load a property before updating.');
            return;
        }

        setError('');
        setLoading(true);

        try {

            const propertyData = {
                ...property,
                monthlyRent: Number(property.monthlyRent)
            };

            await updateProperty(propertyId, propertyData);

            alert('Property updated successfully!');
            navigate('/my-properties');

        } catch (err) {

            console.error('Update Property Error:', err.response?.data || err);

            setError(
                err.response?.data?.message ||
                'Unable to update property.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="container-fluid py-5"
            style={{
                minHeight: '75vh',
                background: 'linear-gradient(135deg, #eef2ff, #f5f3ff, #dbeafe)'
            }}
        >

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-md-9 col-lg-7">

                        <div
                            className="card border-0 rounded-4 overflow-hidden"
                            style={{
                                boxShadow: '0 15px 40px rgba(79,70,229,0.16)'
                            }}
                        >

                            <div
                                className="card-header text-white text-center p-4 border-0"
                                style={{
                                    background: 'linear-gradient(120deg, #d97706, #ea580c)'
                                }}
                            >

                                <i className="bi bi-pencil-square display-4"></i>

                                <h3 className="fw-bold mt-2 mb-1">
                                    Update Property
                                </h3>

                                <p className="mb-0 text-white-50">
                                    Modify your rental property details
                                </p>

                            </div>

                            <div className="card-body p-4 p-md-5">

                                {error && (
                                    <div className="alert alert-danger rounded-3">
                                        <i className="bi bi-exclamation-circle me-2"></i>
                                        {error}
                                    </div>
                                )}

                                <div
                                    className="rounded-3 p-3 mb-4"
                                    style={{ background: '#eef2ff' }}
                                >

                                    <label className="form-label fw-bold">
                                        <i className="bi bi-hash text-primary me-2"></i>
                                        Property ID
                                    </label>

                                    <div className="input-group">

                                        <input
                                            type="number"
                                            className="form-control"
                                            value={propertyId}
                                            onChange={(e) => {
                                                setPropertyId(e.target.value);
                                                setProperty(null);
                                                setError('');
                                            }}
                                            placeholder="Enter property ID"
                                            min="1"
                                        />

                                        <button
                                            className="btn btn-primary fw-semibold"
                                            type="button"
                                            onClick={handleLoad}
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                    Loading...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-search me-2"></i>
                                                    Load Property
                                                </>
                                            )}
                                        </button>

                                    </div>

                                </div>

                                {property && (

                                    <form onSubmit={handleSubmit}>

                                        <div className="mb-3">

                                            <label className="form-label fw-semibold">
                                                <i className="bi bi-house-door text-primary me-2"></i>
                                                Property Name
                                            </label>

                                            <input
                                                type="text"
                                                name="propertyName"
                                                className="form-control"
                                                placeholder="Enter property name"
                                                value={property.propertyName}
                                                onChange={handleChange}
                                                required
                                            />

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label fw-semibold">
                                                <i className="bi bi-person text-primary me-2"></i>
                                                Owner Name
                                            </label>

                                            <input
                                                type="text"
                                                name="ownerName"
                                                className="form-control"
                                                placeholder="Enter owner name"
                                                value={property.ownerName}
                                                onChange={handleChange}
                                                required
                                            />

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label fw-semibold">
                                                <i className="bi bi-geo-alt text-primary me-2"></i>
                                                Address
                                            </label>

                                            <textarea
                                                name="address"
                                                className="form-control"
                                                rows="3"
                                                placeholder="Enter property address"
                                                value={property.address}
                                                onChange={handleChange}
                                                required
                                            ></textarea>

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label fw-semibold">
                                                <i className="bi bi-building text-primary me-2"></i>
                                                Property Type
                                            </label>

                                            <select
                                                name="propertyType"
                                                className="form-select"
                                                value={property.propertyType}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="Apartment">Apartment</option>
                                                <option value="House">House</option>
                                                <option value="Villa">Villa</option>
                                                <option value="PG">PG</option>
                                            </select>

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label fw-semibold">
                                                <i className="bi bi-currency-rupee text-success me-2"></i>
                                                Monthly Rent (₹)
                                            </label>

                                            <input
                                                type="number"
                                                name="monthlyRent"
                                                className="form-control"
                                                placeholder="Enter monthly rent"
                                                min="1"
                                                value={property.monthlyRent}
                                                onChange={handleChange}
                                                required
                                            />

                                        </div>

                                        <div className="mb-4">

                                            <label className="form-label fw-semibold">
                                                Availability Status
                                            </label>

                                            <select
                                                name="availabilityStatus"
                                                className="form-select"
                                                value={property.availabilityStatus}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="Available">Available</option>
                                                <option value="Not Available">Not Available</option>
                                            </select>

                                        </div>

                                        <div className="d-grid gap-2">

                                            <button
                                                type="submit"
                                                className="btn btn-success btn-lg fw-bold"
                                                disabled={loading}
                                            >
                                                {loading ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                                        Updating...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="bi bi-check-circle me-2"></i>
                                                        Update Property
                                                    </>
                                                )}
                                            </button>

                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={() => navigate('/my-properties')}
                                            >
                                                <i className="bi bi-arrow-left me-2"></i>
                                                Back to My Properties
                                            </button>

                                        </div>

                                    </form>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default UpdateProperty;
