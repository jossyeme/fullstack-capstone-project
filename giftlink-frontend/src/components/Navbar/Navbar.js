import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AuthContext';

export default function Navbar() {
    const navigate = useNavigate();
    const { isLoggedIn, setIsLoggedIn } = useAppContext();
    const authToken = sessionStorage.getItem('auth-token');
    const name = sessionStorage.getItem('name');
    const loggedIn = Boolean(authToken) || Boolean(isLoggedIn);

    const handleLogout = () => {
        sessionStorage.removeItem('auth-token');
        sessionStorage.removeItem('name');
        sessionStorage.removeItem('email');
        if (setIsLoggedIn) setIsLoggedIn(false);
        navigate('/app');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <a className="navbar-brand" href="/">GiftLink</a>

            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <a className="nav-link" href="/home.html">Home</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="/app">Gifts</a>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/app/search">Search</Link>
                    </li>
                </ul>

                <ul className="navbar-nav ms-auto">
                    {loggedIn ? (
                        <>
                            <li className="nav-item">
                                <Link className="nav-link" to="/app/profile">
                                    {name ? `Welcome, ${name}` : 'Profile'}
                                </Link>
                            </li>
                            <li className="nav-item">
                                <button
                                    className="nav-link btn btn-link"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="nav-item">
                                <Link className="nav-link" to="/app/login">Login</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/app/register">Register</Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
}