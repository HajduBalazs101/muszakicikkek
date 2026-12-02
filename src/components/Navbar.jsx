import React from 'react';
import {Link, NavLink} from 'react-router-dom';
export default function Navbar(props) {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <NavLink className="nav-link" to="/termekek">Típusok</NavLink>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <NavLink className="nav-link nav-item" to="/uj-tip">Új típusok</NavLink>
                    </ul>
                </div>
            </div>
        </nav>
    );
}