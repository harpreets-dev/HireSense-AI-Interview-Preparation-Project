import "./components.css";
function SkillGapCard({ skill }) {

    const getSeverityColor = (severity) => {

        switch (severity.toLowerCase()) {
            case "high":
                return "#dc2626";

            case "medium":
                return "#f59e0b";

            case "low":
                return "#16a34a";

            default:
                return "#6b7280";
        }
    };

    return (
        <div className="skill-card">

            <h3>{skill.skill}</h3>

            <p>
                <strong>Severity:</strong>{" "}
                <span
                    style={{
                        color: getSeverityColor(skill.severity),
                        fontWeight: "bold",
                        textTransform: "capitalize",
                    }}
                >
                    {skill.severity}
                </span>
            </p>

        </div>
    );
}

export default SkillGapCard;