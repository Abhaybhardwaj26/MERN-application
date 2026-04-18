import React from "react";

function StudentList({ students }) {
  return (
    <ul>
      {students.map((s, i) => (
        <li key={i}>
          {s.name} - {s.age} - {s.course}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;