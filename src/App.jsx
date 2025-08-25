import React from "react";
import { useForm } from "react-hook-form";
function App() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  return (
    <div>
      <form action="" method="">
        <label htmlFor="username">UserName:</label>
        <input
          {...register("username")}
          type="text"
          name="username"
          id="username"
        />
        <label htmlFor="registrationNumber">Registration Number:</label>
        <input
          {...register("registrationNumber")}
          type="number"
          name=""
          id="registrationNumber"
        />
        <label htmlFor="email">Email Address:</label>
        <input {...register("email")} type="email" name="email" id="email" />
        <label htmlFor="department">Department</label>
        <input
          {...register("department")}
          type="text"
          name="department"
          id="department"
        />
        <input type="Submit" />
      </form>
    </div>
  );
}

export default App;
