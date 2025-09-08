import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { isAuthenticated, logout } = useContext(AuthContext);

    const authLinks = (
        <ul>
            <li><Link to="/">Shop</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><a onClick={logout} href="#!">Logout</a></li>
        </ul>
    );

    const guestLinks = (
        <ul>
            <li><Link to="/">Shop</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
        </ul>
    );

    return (
        <nav className="navbar">
            <h1><Link to="/">webapp</Link></h1>
            {isAuthenticated ? authLinks : guestLinks}
        </nav>
    );
};

export default Navbar;