import styles from './Navbar.module.css';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const StyledNavBar = styled.nav`
display: flex;
max-width: 75%;
padding-top: 10px;
padding-bottom: 10px;
padding-left: 5px;
margin-top: 10px;
margin-left: auto;
margin-right: auto;
`;

export const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { pathname } = useLocation();

    return (
            <StyledNavBar className={styles.navbar}>
                {pathname !== '/' && (
                    <Link className={styles.title} to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                )}
                <button
                    className={styles.menuBtn}
                    type="button"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                >
                    <span className={styles.menuIcon} aria-hidden="true" />
                </button>
                <div className={styles.menu}>
                    <ul
                        id="primary-navigation"
                        className={`${styles.menuItems} ${isMenuOpen ? styles.menuItemsOpen : ''}`}
                    >
                        <li>
                            <Link to="/books" onClick={() => setIsMenuOpen(false)}>Books</Link>
                        </li>
                        <li>
                            <Link to="/aboutus" onClick={() => setIsMenuOpen(false)}>About Us</Link>
                        </li>
                        <li>
                            <Link to="/kickstarter" onClick={() => setIsMenuOpen(false)}>Kickstarters</Link>
                        </li>
                        {/* <li>
                            <Link to="/blog">Blog</Link>
                        </li> */}
                        {/* <li>
                            <Link to="/services">Writer Services</Link>
                        </li> */}
                    </ul>
                </div>
            </StyledNavBar>
    )
}

export default NavBar;