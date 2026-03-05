import React, { useRef, useState, useEffect } from "react";

function StudentForm({ addStudent }) {

    const inputRef = useRef();
    const [error, setError] = useState("");

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        const name = inputRef.current.value;

        if (name.trim() === "") {
            setError("Student name is required");
            inputRef.current.focus();
            return;
        }

        addStudent(name);
        inputRef.current.value = "";
        setError("");
        inputRef.current.focus();
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter student name"
                    ref={inputRef}
                />
                <button type="submit" className="addBtn">Add</button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </>
    );
}

export default StudentForm;