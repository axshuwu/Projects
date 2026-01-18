import React, { useState, useEffect } from 'react';
import './Nav.css';

function Nav() {
    const [show, handleShow] = useState(false);

    const transitionNavBar = () => {
        if (window.scrollY > 100) {
            handleShow(true);
        } else {
            handleShow(false);
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", transitionNavBar);
        return () => window.removeEventListener("scroll", transitionNavBar);
    }, []);

    return (
        <div className={`nav ${show && 'nav--black'}`}>
            <div className="nav__contents">
                <div className="nav__left">
                    <img
                        className="nav__logo"
                        src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
                        alt="Netflix Logo"
                    />
                    <div className="nav__links">
                        <span>Home</span>
                        <span>TV Shows</span>
                        <span>Movies</span>
                        <span>New & Popular</span>
                        <span>My List</span>
                    </div>
                </div>

                <div className="nav__right">
                    {/* Search Icon (using simple emoji/text for demo, replace with Feather/FontAwesome icons) */}
                    <span className="nav__icon">🔍</span> 
                    <span className="nav__icon">🔔</span> 
                    <img
                        className="nav__avatar"
                        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                        alt="Avatar"
                    />
                </div>
            </div>
        </div>
    )
}

export default Nav;