
import { useState } from 'react';
import {
    getPropertyByName,
    getPropertiesByType
} from '../../services/propertyService';

function SearchProperty() {

    const [searchType, setSearchType] = useState('name');
    const [searchValue, setSearchValue] = useState('');
    const [properties, setProperties] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {

        e.preventDefault();

        if (!searchValue.trim()) {
            setError('Please enter a search value.');
            return;
        }

        setLoading(true);
        setError('');
        setProperties([]);

        try {

            let response;

            if (searchType === 'name') {
                response = await getPropertyByName(searchValue);
                setProperties(response.data ? [response.data] : []);
            } else {
                response = await getPropertiesByType(searchValue);
                setProperties(response.data);
            }

            if (
                (searchType === 'name' && !response.data) ||
                (searchType === 'type' && response.data.length === 0)
            ) {
                setError('No properties found.');
            }

        } catch (err) {

            setError(
                err.response?.data?.message ||
                'Property search failed.'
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
                background: 'linear-gradient(135deg, #eef2ff, #f5f3ff, #eff6ff)'
            }}
        >

            <div className="container">

                {/* Heading */}
                <div className="mb-5">

                    <h2 className="fw-bold mb-2" style={{ color: '#4338ca' }}>
                        <i className="bi bi-search me-2"></i>
                        Search Properties
                    </h2>

                    <p className="text-secondary">
                        Find rental properties easily by name or property type.
                    </p>

                </div>

                {/* Search Panel */}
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
                            <i className="bi bi-funnel-fill me-2"></i>
                            Property Search
                        </h5>

                    </div>

                    <div className="card-body p-4">

                        <form onSubmit={handleSearch}>

                            <div className="row g-3 align-items-end">

                                <div className="col-md-4">

                                    <label className="form-label fw-semibold">
                                        Search By
                                    </label>

                                    <select
                                        className="form-select"
                                        value={searchType}
                                        onChange={(e) => setSearchType(e.target.value)}
                                    >
                                        <option value="name">Property Name</option>
                                        <option value="type">Property Type</option>
                                    </select>

                                </div>

                                <div className="col-md-6">

                                    <label className="form-label fw-semibold">
                                        Search Value
                                    </label>

                                    {searchType === 'type' ? (

                                        <select
                                            className="form-select"
                                            value={searchValue}
                                            onChange={(e) => setSearchValue(e.target.value)}
                                            required
                                        >
                                            <option value="">Select Property Type</option>
                                            <option value="Apartment">Apartment</option>
                                            <option value="House">House</option>
                                            <option value="Villa">Villa</option>
                                            <option value="PG">PG</option>
                                        </select>

                                    ) : (

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter property name"
                                            value={searchValue}
                                            onChange={(e) => setSearchValue(e.target.value)}
                                            required
                                        />

                                    )}

                                </div>

                                <div className="col-md-2">

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 fw-semibold"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Searching
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-search me-2"></i>
                                                Search
                                            </>
                                        )}
                                    </button>

                                </div>

                            </div>

                        </form>

                    </div>

                </div>

                {/* Error / Empty Message */}
                {error && (
                    <div className="alert alert-info rounded-3">
                        <i className="bi bi-info-circle-fill me-2"></i>
                        {error}
                    </div>
                )}

                {/* Results Heading */}
                {properties.length > 0 && (
                    <div className="mb-4">

                        <h4 className="fw-bold" style={{ color: '#4338ca' }}>
                            <i className="bi bi-buildings-fill me-2"></i>
                            Search Results
                        </h4>

                        <span className="badge bg-primary rounded-pill px-3 py-2">
                            {properties.length} Properties Found
                        </span>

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

                                    <div className="d-flex justify-content-between align-items-center">

                                        <strong className="text-secondary">
                                            Availability
                                        </strong>

                                        <span className={`badge rounded-pill px-3 py-2 ${
                                            property.availabilityStatus?.toLowerCase() === 'available'
                                                ? 'bg-success'
                                                : 'bg-danger'
                                        }`}>
                                            {property.availabilityStatus}
                                        </span>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}

export default SearchProperty;
