
import { useEffect, useState } from 'react';
import { getAllProperties, deleteProperty } from '../../services/propertyService';

function AllProperties() {

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProperties = async () => {

        try {
            const response = await getAllProperties();
            setProperties(response.data);
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load properties.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this property?'
        );

        if (!confirmDelete) return;

        try {
            await deleteProperty(id);
            alert('Property deleted successfully!');
            fetchProperties();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to delete property.'
            );
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3 text-secondary">Loading properties...</p>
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

                {/* Heading */}
                <div className="mb-5">

                    <h2 className="fw-bold mb-2" style={{ color: '#4338ca' }}>
                        <i className="bi bi-buildings-fill me-2"></i>
                        All Properties
                    </h2>

                    <p className="text-secondary">
                        Admin dashboard - View and manage all rental properties.
                    </p>

                </div>

                {/* Property Count */}
                {!error && (
                    <div className="mb-4">
                        <span className="badge bg-primary rounded-pill fs-6 px-3 py-2">
                            <i className="bi bi-house-check me-2"></i>
                            Total Properties: {properties.length}
                        </span>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="alert alert-danger rounded-3">
                        <i className="bi bi-exclamation-circle me-2"></i>
                        {error}
                    </div>
                )}

                {/* Empty State */}
                {!error && properties.length === 0 && (
                    <div className="custom-card text-center py-5">

                        <i className="bi bi-house-x display-1 text-primary"></i>

                        <h4 className="fw-bold mt-3">No Properties Found</h4>

                        <p className="text-secondary mb-0">
                            There are currently no rental properties available.
                        </p>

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
                                        background: 'linear-gradient(120deg, #4338ca, #7c3aed)'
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

                                {/* Footer */}
                                <div className="card-footer bg-white border-0 p-3 pt-0">

                                    <button
                                        className="btn btn-danger w-100 fw-semibold"
                                        onClick={() => handleDelete(property.propertyId)}
                                    >
                                        <i className="bi bi-trash-fill me-2"></i>
                                        Delete Property
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}

export default AllProperties;
