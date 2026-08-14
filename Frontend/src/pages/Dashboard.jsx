import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./pages.css";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

import { useInterview } from "../context/InterviewContext";

function Dashboard() {

    const navigate = useNavigate();

    const { generateReport, loading } = useInterview();

    const [resume, setResume] = useState(null);

    const [form, setForm] = useState({
        jobDescription: "",
        selfDescription: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setError("");

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };

    const handleFileChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        if (file.type !== "application/pdf") {
            setError("Please upload a PDF resume.");
            setResume(null);
            return;
        }

        setError("");
        setResume(file);

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (!resume) {
            setError("Please upload your resume.");
            return;
        }

        const formData = new FormData();

        formData.append("resume", resume);
        formData.append("jobDescription", form.jobDescription);
        formData.append("selfDescription", form.selfDescription);

        const result = await generateReport(formData);

        if (result.success) {
            navigate("/report");
        } else {
            setError(result.message);
        }

    };

    if (loading) {
        return <Loader />;
    }

    return (
        <>
            <Navbar />

            <div className="dashboard">

                <div className="dashboard-card">

                    <h1>Generate AI Interview Report</h1>

                    <p className="dashboard-subtitle">
                        Upload your resume and job description to receive an
                        AI-generated interview report with technical questions,
                        behavioral questions, skill gaps, and a preparation plan.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <label>Upload Resume (PDF)</label>

                        <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            required
                        />

                        <label>Job Description</label>

                        <textarea
                            rows="8"
                            name="jobDescription"
                            value={form.jobDescription}
                            onChange={handleChange}
                            placeholder="Paste the job description here..."
                            required
                        />

                        <label>Tell Us About Yourself</label>

                        <textarea
                            rows="6"
                            name="selfDescription"
                            value={form.selfDescription}
                            onChange={handleChange}
                            placeholder="Describe your background, skills, and experience..."
                            required
                        />

                        {error && (
                            <p className="error">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Generating Interview Report..."
                                : "Generate Interview Report"}
                        </button>

                    </form>

                    <hr style={{ margin: "30px 0" }} />

                    <h2>Previous Reports</h2>

                    <p>
                        View interview reports you've already generated.
                    </p>

                    <button
                        className="btn-secondary"
                        onClick={() => navigate("/reports")}
                    >
                        View Previous Reports
                    </button>

                </div>

            </div>

        </>
    );
}

export default Dashboard;