import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import QuestionCard from "../components/QuestionCard";
import SkillGapCard from "../components/SkillGapCard";
import PlanCard from "../components/PlanCard";

import { useInterview } from "../context/InterviewContext";

function Report() {

    const { report } = useInterview();

    const [activeTab, setActiveTab] = useState("overview");

    if (!report) {
        return (
            <>
                <Navbar />

                <h2
                    style={{
                        textAlign: "center",
                        marginTop: "50px",
                    }}
                >
                    No Interview Report Found
                </h2>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="report-layout">

                <Sidebar />

                <main className="report-content">

                    <div className="tabs">

                        <button
                            className={activeTab === "overview" ? "btn" : "btn-secondary"}
                            onClick={() => setActiveTab("overview")}
                        >
                            Overview
                        </button>

                        <button
                            className={activeTab === "technical" ? "btn" : "btn-secondary"}
                            onClick={() => setActiveTab("technical")}
                        >
                            Technical
                        </button>

                        <button
                            className={activeTab === "behavioral" ? "btn" : "btn-secondary"}
                            onClick={() => setActiveTab("behavioral")}
                        >
                            Behavioral
                        </button>

                        <button
                            className={activeTab === "skills" ? "btn" : "btn-secondary"}
                            onClick={() => setActiveTab("skills")}
                        >
                            Skill Gaps
                        </button>

                        <button
                            className={activeTab === "plan" ? "btn" : "btn-secondary"}
                            onClick={() => setActiveTab("plan")}
                        >
                            Preparation Plan
                        </button>

                    </div>

                    {activeTab === "overview" && (
                        <div className="card">

                            <h1>{report.title}</h1>

                            <h2>Match Score: {report.matchScore}%</h2>

                        </div>
                    )}

                    {activeTab === "technical" && (

                        report.technicalQuestions?.length > 0 ? (

                            report.technicalQuestions.map((question, index) => (
                                <QuestionCard
                                    key={index}
                                    question={question}
                                />
                            ))

                        ) : (

                            <p>No technical questions available.</p>

                        )

                    )}

                    {activeTab === "behavioral" && (

                        report.behavioralQuestions?.length > 0 ? (

                            report.behavioralQuestions.map((question, index) => (
                                <QuestionCard
                                    key={index}
                                    question={question}
                                />
                            ))

                        ) : (

                            <p>No behavioral questions available.</p>

                        )

                    )}

                    {activeTab === "skills" && (

                        report.skillGaps?.length > 0 ? (

                            report.skillGaps.map((skill, index) => (
                                <SkillGapCard
                                    key={index}
                                    skill={skill}
                                />
                            ))

                        ) : (

                            <p>No skill gaps identified.</p>

                        )

                    )}

                    {activeTab === "plan" && (

                        report.preparationPlan?.length > 0 ? (

                            report.preparationPlan.map((item, index) => (
                                <PlanCard
                                    key={index}
                                    item={item}
                                />
                            ))

                        ) : (

                            <p>No preparation plan available.</p>

                        )

                    )}

                </main>

            </div>

        </>
    );
}

export default Report;