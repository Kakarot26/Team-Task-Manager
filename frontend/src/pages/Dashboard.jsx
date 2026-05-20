import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:5000/api/tasks", {
          headers: {
            authorization: token,
          },
        });

        setTasks(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadTasks();
  }, []);

  const completed = tasks.filter((t) => t.status === "Completed").length;

  const overdue = tasks.filter(
    (t) => new Date(t.dueDate) < new Date() && t.status !== "Completed",
  ).length;

  return (
    <div>
      <h1>Dashboard</h1>

      <h3>Total Tasks: {tasks.length}</h3>
      <h3>Completed: {completed}</h3>
      <h3>Overdue: {overdue}</h3>

      {tasks.map((task) => (
        <div key={task._id}>
          <h3>{task.title}</h3>
          <p>{task.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
