
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const username = localStorage.getItem('username');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
        window.location.reload();
    };

    const isActive = (path) => location.pathname === path;

    const linkStyle = (path) => ({
        color: 'white',
        fontWeight: isActive(path) ? '700' : '500',
        background: isActive(path)
            ? 'rgba(255,255,255,0.22)'
            : 'transparent',
        borderRadius: '10px',
        padding: '9px 14px',
        margin: '3px',
        transition: '0.3s ease'
    });

    return (

        <nav
            className="navbar navbar-expand-lg navbar-dark rentspace-navbar shadow"
            style={{
                background: 'linear-gradient(110deg, #312e81, #4f46e5, #7c3aed)',
                padding: '12px 0'
            }}
        >

            <div className="container">

                {/* Brand */}
                <Link
                    className="navbar-brand rentspace-brand fw-bold fs-4"
                    to="/home"
                    style={{ color: 'white' }}
                >
                    <span className="brand-icon me-2">🏡</span>
                    RentSpace
                </Link>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Links */}
                <div className="collapse navbar-collapse" id="navbarContent">

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        {/* Guest Links */}
                        {!token && (
                            <>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/login"
                                        style={linkStyle('/login')}
                                    >
                                        <i className="bi bi-box-arrow-in-right me-1"></i>
                                        Login
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/register"
                                        style={{
                                            ...linkStyle('/register'),
                                            background: isActive('/register')
                                                ? 'rgba(255,255,255,0.25)'
                                                : 'linear-gradient(110deg, #f97316, #ec4899)',
                                            fontWeight: '600'
                                        }}
                                    >
                                        <i className="bi bi-person-plus-fill me-1"></i>
                                        Register
                                    </Link>
                                </li>

                            </>
                        )}

                        {/* User Links */}
                        {token && role === 'USER' && (
                            <>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/my-properties"
                                        style={linkStyle('/my-properties')}
                                    >
                                        <i className="bi bi-house-door-fill me-1"></i>
                                        My Properties
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/add-property"
                                        style={linkStyle('/add-property')}
                                    >
                                        <i className="bi bi-plus-circle-fill me-1"></i>
                                        Add Property
                                    </Link>
                                </li>

                            </>
                        )}

                        {/* Admin Links */}
                        {token && role === 'ADMIN' && (
                            <>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/properties"
                                        style={linkStyle('/properties')}
                                    >
                                        <i className="bi bi-buildings-fill me-1"></i>
                                        All Properties
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/search-property"
                                        style={linkStyle('/search-property')}
                                    >
                                        <i className="bi bi-search me-1"></i>
                                        Search
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/admin"
                                        style={linkStyle('/admin')}
                                    >
                                        <i className="bi bi-speedometer2 me-1"></i>
                                        Dashboard
                                    </Link>
                                </li>

                            </>
                        )}

                        {/* Account Dropdown */}
                        {token && (

                            <li className="nav-item dropdown ms-lg-3">

                                <button
                                    className="nav-link dropdown-toggle account-button border-0"
                                    type="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                    style={{
                                        color: 'white',
                                        background: 'rgba(255,255,255,0.18)',
                                        borderRadius: '25px',
                                        padding: '9px 16px',
                                        fontWeight: '600'
                                    }}
                                >
                                    <i className="bi bi-person-circle me-2"></i>
                                    {username || 'Account'}
                                </button>

                                <ul className="dropdown-menu dropdown-menu-end shadow border-0 rounded-3 mt-2">

                                    <li>
                                        <span className="dropdown-item-text text-secondary small">
                                            Signed in as {role}
                                        </span>
                                    </li>

                                    <li>
                                        <hr className="dropdown-divider" />
                                    </li>

                                    <li>
                                        <button
                                            className="dropdown-item text-danger fw-semibold py-2"
                                            onClick={handleLogout}
                                        >
                                            <i className="bi bi-box-arrow-right me-2"></i>
                                            Logout
                                        </button>
                                    </li>

                                </ul>

                            </li>

                        )}

                    </ul>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;
