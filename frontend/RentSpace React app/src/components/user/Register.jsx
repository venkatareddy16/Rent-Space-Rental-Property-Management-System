
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../../services/authService';

function Register() {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        username: '',
        email: '',
        password: '',
        role: 'USER'
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            await registerUser(user);

            setSuccess('Registration successful! Please login.');

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message || 'Registration failed'
            );
        }
    };

    return (
        <div
            className="container-fluid py-5"
            style={{
                minHeight: '75vh',
                background: 'linear-gradient(135deg, #fce7f3, #ede9fe, #dbeafe)'
            }}
        >
            <div className="row justify-content-center align-items-center">

                <div className="col-md-6 col-lg-4">

                    <div
                        className="card border-0 rounded-4 p-4 p-md-5"
                        style={{
                            boxShadow: '0 15px 40px rgba(124,58,237,0.18)'
                        }}
                    >

                        <div className="text-center mb-4">

                            <div
                                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'linear-gradient(135deg, #9333ea, #ec4899)'
                                }}
                            >
                                <i className="bi bi-person-plus-fill text-white fs-1"></i>
                            </div>

                            <h2 className="fw-bold" style={{ color: '#7e22ce' }}>
                                Create Account
                            </h2>

                            <p className="text-secondary">
                                Join RentSpace and find your perfect home
                            </p>

                        </div>

                        {error && (
                            <div className="alert alert-danger rounded-3">
                                <i className="bi bi-exclamation-circle me-2"></i>
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="alert alert-success rounded-3">
                                <i className="bi bi-check-circle-fill me-2"></i>
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Username
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text bg-light">
                                        <i className="bi bi-person-fill text-primary"></i>
                                    </span>

                                    <input
                                        type="text"
                                        name="username"
                                        className="form-control"
                                        placeholder="Enter your username"
                                        value={user.username}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Email Address
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text bg-light">
                                        <i className="bi bi-envelope-fill text-primary"></i>
                                    </span>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={user.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Password
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text bg-light">
                                        <i className="bi bi-lock-fill text-primary"></i>
                                    </span>

                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Create a password"
                                        value={user.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>

                            <button
                                type="submit"
                                className="btn btn-success w-100 py-2 fw-bold"
                            >
                                <i className="bi bi-person-check-fill me-2"></i>
                                Create Account
                            </button>

                        </form>

                        <div className="text-center mt-4">

                            <p className="text-secondary mb-0">
                                Already have an account?
                            </p>

                            <Link
                                to="/login"
                                className="fw-bold text-decoration-none"
                                style={{ color: '#9333ea' }}
                            >
                                Login Here
                            </Link>

                        </div>

                    </div>

                    <p className="text-center text-secondary mt-3 small">
                        <i className="bi bi-house-heart-fill text-primary me-1"></i>
                        Welcome to the RentSpace community
                    </p>

                </div>

            </div>
        </div>
    );
}

export default Register;
