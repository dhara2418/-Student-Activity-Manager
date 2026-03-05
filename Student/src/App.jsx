import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

let studentId = 1;

function App() {

  const [students, setStudents] = useState([]);
  const presentCount = students.filter(s => s.status === "Present").length;
  const absentCount = students.filter(s => s.status === "Absent").length;

  const addStudent = (name) => {

    const newStudent = {
      id: studentId++,
      name,
      status: "Not Marked",
      showDetails: false
    };

    setStudents([...students, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const markStatus = (id, status) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, status: status }
          : student
      )
    );
  };

  const toggleDetails = (id) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, showDetails: !s.showDetails } : s
      )
    );
  };

  return (
    <div className="container">
      <h1>Student Activity Manager</h1>

      <StudentForm addStudent={addStudent} />

      <h3>Total Students: {students.length}</h3>
      <h4>Present: {presentCount}</h4>
      <h4>Absent: {absentCount}</h4>

      <StudentList
        students={students}
        deleteStudent={deleteStudent}
        markStatus={markStatus}
        toggleDetails={toggleDetails}
      />
    </div>
  );
}

export default App;