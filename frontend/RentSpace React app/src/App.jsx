
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';

import Login from './components/user/Login';
import Register from './components/user/Register';

import MyProperties from './components/property/MyProperties';
import AddProperty from './components/property/AddProperty';
import UpdateProperty from './components/property/UpdateProperty';

import AllProperties from './components/property/AllProperties';
import SearchProperty from './components/property/SearchProperty';
import AdminDashboard from './components/property/AdminDashboard';

import './App.css';

const RoleRoute = ({ allowedRole, children }) => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token) return <Navigate to="/login" replace />;
    if (role !== allowedRole) return <Navigate to="/home" replace />;

    return children;
};

function App() {
    return (
        <BrowserRouter>
            <div className="app-wrapper">
                <Navbar />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/home" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />

                        <Route path="/my-properties" element={
                            <RoleRoute allowedRole="USER">
                                <MyProperties />
                            </RoleRoute>
                        } />

                        <Route path="/add-property" element={
                            <RoleRoute allowedRole="USER">
                                <AddProperty />
                            </RoleRoute>
                        } />

                        <Route path="/update-property" element={
                            <RoleRoute allowedRole="USER">
                                <UpdateProperty />
                            </RoleRoute>
                        } />

                        <Route path="/properties" element={
                            <RoleRoute allowedRole="ADMIN">
                                <AllProperties />
                            </RoleRoute>
                        } />

                        <Route path="/search-property" element={
                            <RoleRoute allowedRole="ADMIN">
                                <SearchProperty />
                            </RoleRoute>
                        } />

                        <Route path="/admin" element={
                            <RoleRoute allowedRole="ADMIN">
                                <AdminDashboard />
                            </RoleRoute>
                        } />

                        <Route path="*" element={<Navigate to="/home" replace />} />
                    </Routes>
                </main>

                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
