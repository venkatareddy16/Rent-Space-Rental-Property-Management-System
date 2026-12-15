
import { useEffect, useState } from 'react';
import {
    getAllProperties,
    partialUpdateProperty
} from '../../services/propertyService';

function AdminDashboard() {

    const [properties, setProperties] = useState([]);
    const [propertyId, setPropertyId] = useState('');
    const [availabilityStatus, setAvailabilityStatus] = useState('Available');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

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

    const handleUpdate = async (e) => {

        e.preventDefault();

        if (!propertyId) {
            setError('Please select a property.');
            return;
        }

        setUpdating(true);
        setError('');

        try {
            await partialUpdateProperty(propertyId, availabilityStatus);

            alert('Availability updated successfully!');

            setPropertyId('');
            setAvailabilityStatus('Available');

            await fetchProperties();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to update availability.'
            );
        } finally {
            setUpdating(false);
        }
    };

    const availableCount = properties.filter(
        property => property.availabilityStatus?.toLowerCase() === 'available'
    ).length;

    const unavailableCount = properties.length - availableCount;

    return (

        <div
            className="container-fluid py-5"
            style={{
                minHeight: '75vh',
                background: 'linear-gradient(135deg, #eef2ff, #f5f3ff, #eff6ff)'
            }}
        >

            <div className="container">

                {/* Dashboard Heading */}
                <div className="mb-5">

                    <h2 className="fw-bold mb-2" style={{ color: '#4338ca' }}>
                        <i className="bi bi-speedometer2 me-2"></i>
                        Admin Dashboard
                    </h2>

                    <p className="text-secondary mb-0">
                        Manage rental properties and monitor availability.
                    </p>

                </div>

                {/* Error Message */}
                {error && (
                    <div className="alert alert-danger rounded-3">
                        <i className="bi bi-exclamation-circle-fill me-2"></i>
                        {error}
                    </div>
                )}

                {/* Statistics Cards */}
                <div className="row g-4 mb-5">

                    <div className="col-md-4">

                        <div
                            className="card border-0 rounded-4 text-white h-100"
                            style={{
                                background: 'linear-gradient(120deg, #4f46e5, #7c3aed)',
                                boxShadow: '0 8px 25px rgba(79,70,229,0.2)'
                            }}
                        >

                            <div className="card-body p-4">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>
                                        <h6 className="mb-2">Total Properties</h6>
                                        <h2 className="fw-bold mb-0">
                                            {properties.length}
                                        </h2>
                                    </div>

                                    <i className="bi bi-buildings-fill fs-1"></i>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div
                            className="card border-0 rounded-4 text-white h-100"
                            style={{
                                background: 'linear-gradient(120deg, #059669, #10b981)',
                                boxShadow: '0 8px 25px rgba(16,185,129,0.2)'
                            }}
                        >

                            <div className="card-body p-4">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>
                                        <h6 className="mb-2">Available Properties</h6>
                                        <h2 className="fw-bold mb-0">
                                            {availableCount}
                                        </h2>
                                    </div>

                                    <i className="bi bi-check-circle-fill fs-1"></i>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div
                            className="card border-0 rounded-4 text-white h-100"
                            style={{
                                background: 'linear-gradient(120deg, #ea580c, #f97316)',
                                boxShadow: '0 8px 25px rgba(249,115,22,0.2)'
                            }}
                        >

                            <div className="card-body p-4">

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>
                                        <h6 className="mb-2">Not Available</h6>
                                        <h2 className="fw-bold mb-0">
                                            {unavailableCount}
                                        </h2>
                                    </div>

                                    <i className="bi bi-house-lock-fill fs-1"></i>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Update Availability */}
                <div
                    className="card border-0 rounded-4 mb-5"
                    style={{
                        boxShadow: '0 10px 30px rgba(79,70,229,0.12)'
                    }}
                >

                    <div
                        className="card-header text-white border-0 rounded-top-4 p-3"
                        style={{
                            background: 'linear-gradient(120deg, #4338ca, #7c3aed)'
                        }}
                    >

                        <h5 className="fw-bold mb-0">
                            <i className="bi bi-pencil-square me-2"></i>
                            Update Property Availability
                        </h5>

                    </div>

                    <div className="card-body p-4">

                        <form onSubmit={handleUpdate}>

                            <div className="row g-3 align-items-end">

                                <div className="col-md-5">

                                    <label className="form-label fw-semibold">
                                        Select Property
                                    </label>

                                    <select
                                        className="form-select"
                                        value={propertyId}
                                        onChange={(e) => setPropertyId(e.target.value)}
                                        required
                                    >

                                        <option value="">Select Property ID</option>

                                        {properties.map((property) => (

                                            <option
                                                key={property.propertyId}
                                                value={property.propertyId}
                                            >
                                                {property.propertyId} - {property.propertyName}
                                            </option>

                                        ))}

                                    </select>

                                </div>

                                <div className="col-md-5">

                                    <label className="form-label fw-semibold">
                                        Availability Status
                                    </label>

                                    <select
                                        className="form-select"
                                        value={availabilityStatus}
                                        onChange={(e) => setAvailabilityStatus(e.target.value)}
                                    >
                                        <option value="Available">Available</option>
                                        <option value="Not Available">Not Available</option>
                                    </select>

                                </div>

                                <div className="col-md-2">

                                    <button
                                        type="submit"
                                        className="btn btn-success w-100 fw-semibold"
                                        disabled={loading || updating}
                                    >
                                        {updating ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Updating
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-check-circle me-2"></i>
                                                Update
                                            </>
                                        )}
                                    </button>

                                </div>

                            </div>

                        </form>

                    </div>

                </div>

                {/* Property Overview */}
                <div
                    className="card border-0 rounded-4 overflow-hidden"
                    style={{
                        boxShadow: '0 10px 30px rgba(79,70,229,0.12)'
                    }}
                >

                    <div
                        className="card-header text-white border-0 p-3"
                        style={{
                            background: 'linear-gradient(120deg, #4338ca, #6366f1)'
                        }}
                    >

                        <h5 className="fw-bold mb-0">
                            <i className="bi bi-table me-2"></i>
                            Property Overview
                        </h5>

                    </div>

                    <div className="card-body p-0">

                        {loading ? (

                            <div className="text-center py-5">

                                <div className="spinner-border text-primary"></div>

                                <p className="text-secondary mt-2">
                                    Loading properties...
                                </p>

                            </div>

                        ) : (

                            <div className="table-responsive">

                                <table className="table table-hover align-middle mb-0">

                                    <thead style={{ background: '#eef2ff' }}>

                                        <tr>
                                            <th className="p-3">ID</th>
                                            <th>Property Name</th>
                                            <th>Owner</th>
                                            <th>Type</th>
                                            <th>Monthly Rent</th>
                                            <th>Availability</th>
                                        </tr>

                                    </thead>

                                    <tbody>

                                        {properties.map((property) => (

                                            <tr key={property.propertyId}>

                                                <td className="p-3 fw-bold text-primary">
                                                    #{property.propertyId}
                                                </td>

                                                <td className="fw-semibold">
                                                    {property.propertyName}
                                                </td>

                                                <td>
                                                    <i className="bi bi-person-circle text-primary me-2"></i>
                                                    {property.ownerName}
                                                </td>

                                                <td>
                                                    <span className="badge bg-info text-dark rounded-pill px-3 py-2">
                                                        {property.propertyType}
                                                    </span>
                                                </td>

                                                <td className="fw-bold text-primary">
                                                    ₹{Number(property.monthlyRent).toLocaleString('en-IN')}
                                                </td>

                                                <td>

                                                    <span className={`badge rounded-pill px-3 py-2 ${
                                                        property.availabilityStatus?.toLowerCase() === 'available'
                                                            ? 'bg-success'
                                                            : 'bg-danger'
                                                    }`}>
                                                        {property.availabilityStatus}
                                                    </span>

                                                </td>

                                            </tr>

                                        ))}

                                        {properties.length === 0 && (

                                            <tr>
                                                <td colSpan="6" className="text-center py-5 text-secondary">
                                                    <i className="bi bi-house-x fs-2 d-block mb-2"></i>
                                                    No properties found.
                                                </td>
                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </div>

    );
}

export default AdminDashboard;
