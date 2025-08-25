import React from "react";

function StudentsPage() {
  const students = JSON.parse(localStorage.getItem("students")) || [];

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        All Registered Students
      </h2>

      {students.length === 0 ? (
        <p className="text-center text-gray-600">No students added yet.</p>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {students.map((student, index) => (
            <div
              key={index}
              className="bg-white shadow rounded-lg p-4 border border-gray-200"
            >
              <p>
                <span className="font-semibold">Username:</span>{" "}
                {student.username}
              </p>
              <p>
                <span className="font-semibold">Registration #:</span>{" "}
                {student.registrationNumber}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {student.email}
              </p>
              <p>
                <span className="font-semibold">Department:</span>{" "}
                {student.department}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentsPage;
