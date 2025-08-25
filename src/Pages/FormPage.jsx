import React, { useState } from "react";
import { useForm } from "react-hook-form";
function FormPage() {
  const [isSubmitted, setisSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [students, setStudents] = useState(() => {
    const stored = localStorage.getItem("students");
    return stored ? JSON.parse(stored) : [];
  });
  const onSubmit = (data) => {
    setisSubmitted(true);
    const updatedStudents = [...students, data];
    setStudents(updatedStudents);
    localStorage.setItem("students", JSON.stringify(updatedStudents));
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md rounded-lg px-6 sm:px-8 py-8 w-full max-w-sm sm:max-w-md md:max-w-lg"
      >
        {/* Form Heading */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Enter Student Details
        </h2>
        {/* ✅ Success Message */}
        {isSubmitted && (
          <div className="mb-4 text-green-600 font-medium text-center">
            User data submitted successfully!
          </div>
        )}

        {/* Username Field */}
        <label
          htmlFor="username"
          className="block text-gray-700 font-semibold mb-1"
        >
          UserName:
        </label>
        <input
          {...register("username", {
            minLength: {
              value: 3,
              message: "Minimum length of username is 3",
            },
            required: "Username is required",
          })}
          type="text"
          id="username"
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.username && (
          <div className="text-red-500 text-sm mb-4">
            {errors.username.message}
          </div>
        )}

        {/* Registration Number Field */}
        <label
          htmlFor="registrationNumber"
          className="block text-gray-700 font-semibold mb-1"
        >
          Registration Number:
        </label>
        <input
          {...register("registrationNumber", {
            required: "Registration number is required",
          })}
          type="number"
          id="registrationNumber"
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.registrationNumber && (
          <div className="text-red-500 text-sm mb-4">
            {errors.registrationNumber.message}
          </div>
        )}

        {/* Email Field */}
        <label
          htmlFor="email"
          className="block text-gray-700 font-semibold mb-1"
        >
          Email Address:
        </label>
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Entered value does not match email format",
            },
          })}
          type="email"
          id="email"
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.email && (
          <div className="text-red-500 text-sm mb-4">
            {errors.email.message}
          </div>
        )}

        {/* Department Field */}
        <label
          htmlFor="department"
          className="block text-gray-700 font-semibold mb-1"
        >
          Department:
        </label>
        <input
          {...register("department", { required: "Department is required" })}
          type="text"
          id="department"
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.department && (
          <div className="text-red-500 text-sm mb-4">
            {errors.department.message}
          </div>
        )}

        {/* Submit Button */}
        <input
          disabled={isSubmitting}
          type="submit"
          value="Submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 mt-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </form>
    </div>
  );
}

export default FormPage;
