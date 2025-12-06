"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const handleLogout = () => {
    signOut({
      callbackUrl: "/login", // Redirect to login page after logout
    });
  };
  const pathName = usePathname();

  if (pathName === "/login" || pathName === "/register") {
    return null;
  }
  return (
    <div className=" h-10 w-full bg-green-300 px-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Link href="/" className="bg-amber-200 p-1 rounded-md">
          Home
        </Link>
        <Link href="/invoices" className="bg-amber-200 p-1 rounded-md">
          Invoices
        </Link>
      </div>
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}
