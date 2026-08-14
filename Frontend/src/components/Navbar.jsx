import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./components.css";

function Navbar() {

    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const handleLogout = async () => {

        await logout();

        navigate("/login");

    };

    return (

        <nav className="navbar">

            <div className="nav-left">

                <Link
                    to="/dashboard"
                    className="logo"
                >
                    HireSense
                </Link>

                {user && (
                    <div className="nav-links">

                        <Link
                            to="/dashboard"
                            className="nav-link"
                        >
                            Dashboard
                        </Link>

                        <Link
                            to="/reports"
                            className="nav-link"
                        >
                            Previous Reports
                        </Link>

                    </div>
                )}

            </div>

            <div className="nav-right">

                {user && (
                    <>

                        <span className="user-name">
                            Welcome, {user.username}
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