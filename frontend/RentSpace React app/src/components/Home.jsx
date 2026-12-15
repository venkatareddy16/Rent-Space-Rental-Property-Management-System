
import { Link } from 'react-router-dom';

function Home() {

    return (
        <div>

            {/* Hero Section */}
            <section
                className="text-white py-5"
                style={{
                    background: 'linear-gradient(120deg, #312e81, #4f46e5, #7c3aed)'
                }}
            >
                <div className="container py-5">
                    <div className="row align-items-center">

                        <div className="col-lg-7">

                            <span className="badge bg-warning text-dark mb-3 fs-6 px-3 py-2">
                                Welcome to RentSpace
                            </span>

                            <h1 className="display-4 fw-bold">
                                Find Your Perfect
                                <span className="text-warning"> Rental Home</span>
                            </h1>

                            <p className="lead mt-3">
                                Discover comfortable apartments and rental
                                properties that match your lifestyle and budget.
                                Your dream home is just a few clicks away.
                            </p>

                            <div className="mt-4">

                                <Link to="/properties"
                                    className="btn btn-warning btn-lg fw-bold me-2 mb-2 shadow">
                                    <i className="bi bi-search me-2"></i>
                                    Explore Properties
                                </Link>

                                <Link to="/register"
                                    className="btn btn-outline-light btn-lg mb-2">
                                    Get Started
                                </Link>

                            </div>

                        </div>

                        <div className="col-lg-5 text-center mt-5 mt-lg-0">

                            <div className="bg-white text-primary rounded-4 shadow-lg p-5">

                                <i className="bi bi-house-heart-fill display-1"
                                    style={{ color: '#7c3aed' }}>
                                </i>

                                <h2 className="fw-bold mt-3">
                                    RentSpace
                                </h2>

                                <p className="text-secondary mb-0">
                                    Your Home. Your Comfort. Your Space.
                                </p>

                                <div className="d-flex justify-content-center gap-3 mt-4">
                                    <span className="badge bg-primary p-2">Easy Search</span>
                                    <span className="badge bg-success p-2">Secure</span>
                                </div>

                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container py-5">

                <div className="text-center mb-5">

                    <h2 className="fw-bold" style={{ color: '#4338ca' }}>
                        Why Choose RentSpace?
                    </h2>

                    <p className="text-secondary">
                        Everything you need to find and manage rental properties.
                    </p>

                </div>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="custom-card h-100 text-center">

                            <div className="mb-3">
                                <i className="bi bi-search display-3 text-primary"></i>
                            </div>

                            <h4 className="fw-bold text-primary">
                                Easy Search
                            </h4>

                            <p className="text-secondary mb-0">
                                Search rental properties by name, type,
                                property ID, and user ID.
                            </p>

                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="custom-card h-100 text-center">

                            <div className="mb-3">
                                <i className="bi bi-house-check-fill display-3 text-success"></i>
                            </div>

                            <h4 className="fw-bold text-success">
                                Manage Properties
                            </h4>

                            <p className="text-secondary mb-0">
                                Add, view, update, and manage rental
                                property information.
                            </p>

                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="custom-card h-100 text-center">

                            <div className="mb-3">
                                <i className="bi bi-shield-lock-fill display-3 text-warning"></i>
                            </div>

                            <h4 className="fw-bold" style={{ color: '#d97706' }}>
                                Secure Access
                            </h4>

                            <p className="text-secondary mb-0">
                                Secure login with JWT authentication
                                and USER/ADMIN access control.
                            </p>

                        </div>
                    </div>

                </div>
            </section>

            {/* Call To Action */}
            <section
                className="py-5 text-white"
                style={{
                    background: 'linear-gradient(120deg, #7c3aed, #4f46e5)'
                }}
            >
                <div className="container text-center py-4">

                    <h2 className="fw-bold">
                        Ready to Find Your New Home?
                    </h2>

                    <p className="mt-3">
                        Explore available rental properties with RentSpace.
                    </p>

                    <Link to="/properties"
                        className="btn btn-warning btn-lg fw-bold mt-2 shadow">
                        View Properties
                        <i className="bi bi-arrow-right ms-2"></i>
                    </Link>

                </div>
            </section>

        </div>
    );
}

export default Home;
