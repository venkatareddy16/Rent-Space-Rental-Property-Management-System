
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../../services/AuthService';

function Login() {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await loginUser(user);
            const data = response.data;

            // Store login details
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            localStorage.setItem('username', data.username);
            localStorage.setItem(
                'userId',
                data.userId ?? data.id ?? data.Id
            );
            localStorage.setItem('email', data.email);

            // Navigate based on role
            if (data.role === 'ADMIN') {
                navigate('/admin');
            } else {
                navigate('/home');
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Invalid email or password'
            );
        }
    };

    return (
        <div
            className="container-fluid py-5"
            style={{
                minHeight: '75vh',
                background: 'linear-gradient(135deg, #eef2ff, #ede9fe, #dbeafe)'
            }}
        >
            <div className="row justify-content-center align-items-center">

                <div className="col-md-6 col-lg-4">

                    <div
                        className="card border-0 rounded-4 p-4 p-md-5"
                        style={{
                            boxShadow: '0 15px 40px rgba(79,70,229,0.18)'
                        }}
                    >

                        <div className="text-center mb-4">

                            <div
                                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'linear-gradient(135deg, #4f46e5, #9333ea)'
                                }}
                            >
                                <i className="bi bi-person-fill text-white fs-1"></i>
                            </div>

                            <h2 className="fw-bold" style={{ color: '#4338ca' }}>
                                Welcome Back!
                            </h2>

                            <p className="text-secondary">
                                Login to your RentSpace account
                            </p>

                        </div>

                        {error && (
                            <div className="alert alert-danger rounded-3">
                                <i className="bi bi-exclamation-circle me-2"></i>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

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
                                        placeholder="Enter your password"
                                        value={user.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100 py-2 fw-bold"
                            >
                                <i className="bi bi-box-arrow-in-right me-2"></i>
                                Login
                            </button>

                        </form>

                        <div className="text-center mt-4">

                            <p className="text-secondary mb-0">
                                Don't have an account?
                            </p>

                            <Link
                                to="/register"
                                className="fw-bold text-decoration-none"
                                style={{ color: '#6d28d9' }}
                            >
                                Create an Account
                            </Link>

                        </div>

                    </div>

                    <p className="text-center text-secondary mt-3 small">
                        <i className="bi bi-shield-lock-fill text-success me-1"></i>
                        Secure login powered by JWT authentication
                    </p>

                </div>

            </div>
        </div>
    );
}

export default Login;
