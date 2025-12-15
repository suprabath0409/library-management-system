import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">📚 Library Portal</Link>
            </div>
            <ul className="navbar-links">
                <li><Link to="/books">Books</Link></li>
                <li><Link to="/members">Members</Link></li>
                <li><Link to="/issues">Issues</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;
