import { NavLink, useNavigate } from "react-router-dom";
import { downloadResume } from "../services/api";
import { useInterview } from "../context/InterviewContext";
import { useAuth } from "../context/AuthContext";

function Sidebar() {

    const navigate = useNavigate();

    const { report, setReport } = useInterview();
    const { logout } = useAuth();

    const handleNewInterview = () => {
        setReport(null);
        navigate("/dashboard");
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleDownload = async () => {

        try {

            const response = await downloadResume();

            const url = window.URL.createObjectURL(
                new Blob([response.data])
            );

            const link = document.createElement("a");

            link.href = url;
            link.download = "HireSense_Resume.pdf";

            document.body.appendChild(link);

            link.click();

            link.remove();

        } catch (error) {

            alert("Unable to download resume.");

        }

    };

    return (

        <aside className="sidebar">

            <h2>HireSense</h2>

            <NavLink to="/dashboard">
                Dashboard
            </NavLink>

            {report && (
                <>
                    <a href="#overview">Overview</a>

                    <a href="#technical">
                        Technical Questions
                    </a>

                    <a href="#behavioral">
                        Behavioral Questions
                    </a>

                    <a href="#skillgaps">
                        Skill Gaps
                    </a>

                    <a href="#plan">
                        Preparation Plan
                    </a>

                    <button
                        className="btn"
                        onClick={handleDownload}
                    >
                        Download Resume
                    </button>
                </>
            )}

            <button
                className="btn"
                onClick={handleNewInterview}
            >
                New Interview
            </button>

            <button
                className="btn btn-secondary"
                onClick={handleLogout}
            >
                Logout
            </button>

        </aside>

    );
}

export default Sidebar;