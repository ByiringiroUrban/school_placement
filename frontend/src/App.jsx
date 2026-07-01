import { useState } from "react";
import "./App.css";

function App() {

  const [formData, setFormData] = useState({
    study_hours: "",
    attendance: "",
    sleep_hours: "",
    internet_usage: "",
    assignments_completed: "",
    previous_score: "",
    exam_score: ""
  });

  const [result, setResult] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.placement_status) {
        setResult(data.placement_status);
      } else {
        setResult(data.error);
      }

    } catch (error) {
      setResult("Server Error");
    }
  };

  return (
    <div className="container">

      <h1>Student Placement Prediction</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="number"
          name="study_hours"
          placeholder="Study Hours"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="attendance"
          placeholder="Attendance %"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="sleep_hours"
          placeholder="Sleep Hours"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="internet_usage"
          placeholder="Internet Time"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="assignments_completed"
          placeholder="Assignment Score"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="previous_score"
          placeholder="Previous Score"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="exam_score"
          placeholder="Exam Score"
          onChange={handleChange}
          required
        />

        <button type="submit">
          Predict
        </button>

      </form>

      {
        result && (
          <h2>
            Placement Status: {result}
          </h2>
        )
      }

    </div>
  );
}

export default App;
          