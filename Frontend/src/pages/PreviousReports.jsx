import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./pages.css";

import Navbar from "../components/Navbar";

import {
    getAllInterviewReports,
    getInterviewReport,
    deleteInterviewReport
} from "../services/api";

import { useInterview } from "../context/InterviewContext";

function PreviousReports() {

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const { setReport } = useInterview();

    useEffect(() => {
        fetchReports();
    }, []);

    async function fetchReports() {

        try {

            const response = await getAllInterviewReports();

            setReports(response.data.interviewReports);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    async function handleView(id) {

        try {

            const response = await getInterviewReport(id);

            setReport(response.data.interviewReport);

            navigate("/report");

        } catch (error) {

            console.error(error);

            alert("Unable to open report.");

        }

    }

    async function handleDelete(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this interview report?"
        );

        if (!confirmDelete) return;

        try {

            await deleteInterviewReport(id);

            setReports((prevReports) =>
                prevReports.filter((report) => report._id !== id)
            );

        } catch (error) {

            console.error(error);

            alert("Failed to delete report.");

        }

    }

    return (

        <>
            <Navbar />

            <div className="page-container">

                <h1>Previous Interview Reports</h1>

                {loading ? (

                    <p>Loading...</p>

                ) : reports.length === 0 ? (

                    <div className="card">

                        <h2>No Reports Found</h2>

                        <p>
                            Generate your first interview report from the Dashboard.
                        </p>

                    </div>

                ) : (

                    reports.map((report) => (

                        <div
                            className="card"
                            key={report._id}
                        >

                            <h2>{report.title}</h2>

                            <p>
                                <strong>Match Score:</strong> {report.matchScore}%
                            </p>

                            <p>
                                <strong>Date:</strong>{" "}
                                {new Date(report.createdAt).toLocaleDateString()}
                            </p>

                            <div
                                style={{
                                    display: "flex",
                                    gap: "10px",
                                    marginTop: "15px"
                                }}
                            >

                                <button
                                    className="btn"
                                    onClick={() => handleView(report._id)}
                                >
                                    View Report
                                </button>

                                <button
                                    className="btn-danger"
                                    onClick={() => handleDelete(report._id)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </>

    );

}

export default PreviousReports;