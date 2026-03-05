import React from "react";

function StudentCard({ student, deleteStudent, markStatus, toggleDetails }) {

  return (
    <>
      <div className="card">

        <h3>{student.name}</h3>

        <p className="status">Status: {student.status}</p>

        <div className="actions">

          <button
            className="toggle"
            onClick={() => toggleDetails(student.id)}
          >
            Details
          </button>

          <button
            className="present"
            onClick={() => markStatus(student.id, "Present")}
          >
            Present
          </button>

          <button
            className="absent"
            onClick={() => markStatus(student.id, "Absent")}
          >
            Absent
          </button>

          <button
            className="delete"
            onClick={() => deleteStudent(student.id)}
          >
            Delete
          </button>

        </div>

        {student.showDetails && (
          <p>Student ID: {student.id}</p>
        )}

      </div>
    </>
  );
}

export default StudentCard;