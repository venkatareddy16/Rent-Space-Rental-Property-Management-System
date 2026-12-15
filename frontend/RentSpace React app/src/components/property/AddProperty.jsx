
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addProperty } from '../../services/propertyService';

function AddProperty() {

    const navigate = useNavigate();

    const userId = Number(localStorage.getItem('userId'));

    const [property, setProperty] = useState({
        propertyName: '',
        ownerName: '',
        address: '',
        propertyType: '',
        monthlyRent: '',
        availabilityStatus: 'Available'
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setProperty({
            ...property,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!userId || Number.isNaN(userId)) {
            setError('User ID not found. Please login again.');
            return;
        }

        setLoading(true);

        try {

            const propertyData = {
                ...property,
                monthlyRent: Number(property.monthlyRent),
                user: {
                    id: userId
                }
            };

            await addProperty(propertyData);

            alert('Property added successfully!');
            navigate('/my-properties');

        } catch (err) {

            console.error('Add Property Error:', err.response?.data || err);

            setError(
                err.response?.data?.message ||
                err.response?.data ||
                'Unable to add property. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="container-fluid py-5"
            style={{
                background: 'linear-gradient(135deg, #eef2ff, #ede9fe, #dbeafe)'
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
                                    background: 'linear-gradient(120deg, #4338ca, #7c3aed)'
                                }}
                            >

                                <i className="bi bi-house-add display-4"></i>

                                <h3 className="fw-bold mt-2 mb-1">
                                    Add New Property
                                </h3>

                                <p className="mb-0 text-white-50">
                                    Enter your property details below
                                </p>

                            </div>

                            <div className="card-body p-4 p-md-5">

                                {error && (
                                    <div className="alert alert-danger rounded-3">
                                        <i className="bi bi-exclamation-circle me-2"></i>
                                        {error}
                                    </div>
                                )}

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
                                            placeholder="Enter complete property address"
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
                                            <option value="">Select Property Type</option>
                                            <option value="Apartment">Apartment</option>
                                            <option value="House">House</option>
                                            <option value="Villa">Villa</option>
                                            <option value="PG">PG</option>
                                        </select>

                                    </div>

                                    <div className="mb-4">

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

                                    <div className="d-grid gap-2">

                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-lg fw-bold"
                                            disabled={loading || !userId}
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                    Adding Property...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-plus-circle me-2"></i>
                                                    Add Property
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

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AddProperty;
