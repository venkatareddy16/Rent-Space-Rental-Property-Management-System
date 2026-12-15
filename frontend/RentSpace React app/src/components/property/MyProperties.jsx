
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPropertiesByUserId } from '../../services/propertyService';

function MyProperties() {

    const userId = localStorage.getItem('userId');

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchProperties = async () => {

            try {
                const response = await getPropertiesByUserId(userId);
                setProperties(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to load your properties.'
                );
            } finally {
                setLoading(false);
            }
        };

        if (userId) {
            fetchProperties();
        } else {
            setError('User ID not found. Please login again.');
            setLoading(false);
        }

    }, [userId]);

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3 text-secondary">
                    Loading your properties...
                </p>
            </div>
        );
    }

    return (
        <div
            className="container-fluid py-5"
            style={{
                minHeight: '75vh',
                background: 'linear-gradient(135deg, #eef2ff, #f5f3ff, #eff6ff)'
            }}
        >

            <div className="container">

                {/* Page Heading */}
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-5">

                    <div>
                        <h2 className="fw-bold mb-1" style={{ color: '#4338ca' }}>
                            <i className="bi bi-houses-fill me-2"></i>
                            My Properties
                        </h2>

                        <p className="text-secondary mb-0">
                            View and manage all your rental properties.
                        </p>
                    </div>

                    <Link to="/add-property"
                        className="btn btn-primary btn-lg fw-semibold shadow-sm">
                        <i className="bi bi-plus-circle me-2"></i>
                        Add Property
                    </Link>

                </div>

                {/* Property Count */}
                {!error && (
                    <div className="mb-4">
                        <span className="badge rounded-pill bg-primary fs-6 px-3 py-2">
                            Total Properties: {properties.length}
                        </span>
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="alert alert-danger rounded-3">
                        <i className="bi bi-exclamation-circle me-2"></i>
                        {error}
                    </div>
                )}

                {/* Empty Message */}
                {!error && properties.length === 0 && (
                    <div className="custom-card text-center py-5">

                        <i className="bi bi-house-x display-1 text-primary"></i>

                        <h4 className="fw-bold mt-3">
                            No Properties Found
                        </h4>

                        <p className="text-secondary">
                            You haven't added any properties yet.
                            Start by adding your first property.
                        </p>

                        <Link to="/add-property"
                            className="btn btn-primary mt-2">
                            <i className="bi bi-plus-circle me-2"></i>
                            Add Your First Property
                        </Link>

                    </div>
                )}

                {/* Property Cards */}
                <div className="row g-4">

                    {properties.map((property) => (

                        <div
                            className="col-md-6 col-lg-4"
                            key={property.propertyId}
                        >

                            <div
                                className="card h-100 border-0 rounded-4 overflow-hidden"
                                style={{
                                    boxShadow: '0 8px 25px rgba(79,70,229,0.12)',
                                    transition: '0.3s ease'
                                }}
                            >

                                {/* Card Header */}
                                <div
                                    className="text-white p-3"
                                    style={{
                                        background: 'linear-gradient(120deg, #4f46e5, #7c3aed)'
                                    }}
                                >

                                    <div className="d-flex justify-content-between align-items-center">

                                        <h5 className="fw-bold mb-0">
                                            <i className="bi bi-house-door-fill me-2"></i>
                                            {property.propertyName}
                                        </h5>

                                        <span className="badge bg-light text-primary">
                                            #{property.propertyId}
                                        </span>

                                    </div>

                                </div>

                                {/* Card Body */}
                                <div className="card-body p-4">

                                    <p className="text-secondary mb-3">
                                        <i className="bi bi-geo-alt-fill text-danger me-2"></i>
                                        {property.address}
                                    </p>

                                    <hr />

                                    <p className="mb-2">
                                        <i className="bi bi-person-fill text-primary me-2"></i>
                                        <strong>Owner:</strong> {property.ownerName}
                                    </p>

                                    <p className="mb-3">
                                        <i className="bi bi-building text-primary me-2"></i>
                                        <strong>Type:</strong> {property.propertyType}
                                    </p>

                                    {/* Rent */}
                                    <div
                                        className="rounded-3 p-3 mb-3"
                                        style={{ background: '#eef2ff' }}
                                    >

                                        <small className="text-secondary">
                                            Monthly Rent
                                        </small>

                                        <h4 className="fw-bold text-primary mb-0">
                                            ₹{Number(property.monthlyRent).toLocaleString('en-IN')}
                                            <small className="fs-6 text-secondary"> / month</small>
                                        </h4>

                                    </div>

                                    {/* Availability */}
                                    <div className="d-flex justify-content-between align-items-center">

                                        <strong className="text-secondary">
                                            Availability
                                        </strong>

                                        <span className={`badge rounded-pill px-3 py-2 ${
                                            property.availabilityStatus?.toLowerCase() === 'available'
                                                ? 'bg-success'
                                                : 'bg-danger'
                                        }`}>
                                            <i className="bi bi-circle-fill me-1"
                                                style={{ fontSize: '7px' }}>
                                            </i>
                                            {property.availabilityStatus}
                                        </span>

                                    </div>

                                </div>

                                {/* Card Footer */}
                                <div className="card-footer bg-white border-0 p-3 pt-0">

                                    <Link
                                        to={`/update-property?id=${property.propertyId}`}
                                        className="btn btn-warning w-100 fw-semibold"
                                    >
                                        <i className="bi bi-pencil-square me-2"></i>
                                        Update Property
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}

export default MyProperties;
