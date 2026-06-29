import { useState } from "react";
import "./App.css";

function App() {

  const [formData, setFormData] = useState({
    study_ho: "",
    attendance: "",
    sleep_ho: "",
    internet_t: "",
    assignmer: "",
    previous_: "",
    exam_sco: ""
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
          name="study_ho"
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
          name="sleep_ho"
          placeholder="Sleep Hours"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="internet_t"
          placeholder="Internet Time"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="assignmer"
          placeholder="Assignment Score"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="previous_"
          placeholder="Previous Score"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="exam_sco"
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
          