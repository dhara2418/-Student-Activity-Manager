import React from "react";
import StudentCard from "./StudentCard";

function StudentList({ students, deleteStudent, markStatus, toggleDetails }) {

  if (students.length === 0) {
    return <h3>No Students Found</h3>;
  }

  return (
    <>
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          deleteStudent={deleteStudent}
          markStatus={markStatus}
          toggleDetails={toggleDetails}
        />
      ))}
    </>
  );
}

export default StudentList;