import React from "react";
import { LoginForm } from "./_components/LoginForm";

export default function page() {
  return (
    <div className=" w-3/6 flex flex-col justify-center items-center h-full w-full gap-5">
      <h1>Login</h1>
      <LoginForm />
    </div>
  );
}
