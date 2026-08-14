import "./components.css";
function PlanCard({ item }) {

    return (
        <div className="plan-card">

            <h3>Day {item.day}</h3>

            <h4>{item.focus}</h4>

            {item.tasks && item.tasks.length > 0 && (
                <ul className="task-list">
                    {item.tasks.map((task, index) => (
                        <li key={index}>
                            {task}
                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}

export default PlanCard;