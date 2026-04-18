import React, { useState } from "react";
import axios from "axios";

function StudentForm({ addStudent }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    course: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:5000/students", form)
      .then(res => {
        addStudent(res.data);
        setForm({ name: "", age: "", course: "" });
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="age" placeholder="Age" onChange={handleChange} />
      <input name="course" placeholder="Course" onChange={handleChange} />
      <button type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;