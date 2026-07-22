import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">

            <Link to="/dashboard" className="logo">
                HireSense
            </Link>

            <div className="nav-right">

                {user && (
                    <>
                        <span className="user-name">
                            {user.name}
                        </span>

                        <button
                            className="btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                )}

            </div>

        </nav>
    );
}

export default Navbar;