import Link from "next/link";
import React from "react";
import LogoutButton from "./LogoutButton";

export default function NavBar() {
  const session = true;
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link href={"/"} className="text-xl text-blue-600 font-bold">
          Contact Manager
        </Link>

        <div className="flex item-center space-x-4">
          {session ? (
            <>
              <Link href={"/"} className="mr-4 hover:text-blue-800">
                Contact
              </Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href={"/login"} className="mr-8 hover:text-blue-800">
                Login
              </Link>
              <Link href={"/register"} className="hover:text-blue-800">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
