import React, { useEffect, useState } from "react";
import axios from "axios";

// ✅ Correct path (based on your error)
import StudentForm from "./Components/StudentForm";
import StudentList from "./Components/StudentList";

function App() {
  const [students, setStudents] = useState([]);

  // Fetch students from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Add student to state
  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Student Management App</h1>

      <StudentForm addStudent={addStudent} />
      <StudentList students={students} />
    </div>
  );
}

export default App;