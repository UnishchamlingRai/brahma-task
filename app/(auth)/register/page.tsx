import React from "react";
import { RegisterForm } from "./_components/RegisterForm";

export default function page() {
  return (
    <div className=" w-3/6 flex flex-col justify-center items-center h-full w-full gap-5">
      <h1>Sign UP</h1>
      <RegisterForm />
    </div>
  );
}
