
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="rentspace-footer">
            <div className="container py-5">
                <div className="row g-4">

                    <div className="col-md-4">
                        <h3 className="footer-brand">🏡 RentSpace</h3>
                        <p>
                            Find your perfect rental property with RentSpace.
                            Simple, secure and convenient property management.
                        </p>
                    </div>

                    <div className="col-md-4">
                        <h5>Quick Links</h5>
                        <ul className="footer-links">
                            <li><Link to="/home">Home</Link></li>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/register">Register</Link></li>
                        </ul>
                    </div>

                    <div className="col-md-4">
                        <h5>Contact</h5>
                        <p>📧 support@rentspace.com</p>
                        <p>📍 Hyderabad, India</p>
                    </div>

                </div>
            </div>

            <div className="footer-bottom">
                <p className="mb-0">
                    © {new Date().getFullYear()} RentSpace. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
