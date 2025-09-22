import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="shadow-md bg-white">
      <div className="container mx-auto px-4">
        <nav className="flex justify-between items-center p-4  ">
          {/* Logo */}
          <Link tp="/">
            <h1 className="text-2xl font-bold">Book Collection</h1>
          </Link>

          {/* Hamburger button (small screen) */}
          <div
            className="md:hidden cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
          </div>

          {/* Links + Buttons */}
          <div
            className={`z-[99] flex flex-col md:flex-row md:items-center md:gap-6 absolute md:static bg-white w-full md:w-auto p-4 md:p-0 transition-all duration-300 shadow-md md:shadow-none
        ${open ? "top-14 left-0" : "top-[-400px] left-0"}`}
          >
            {/* Menu center align */}
            <ul className="flex flex-col md:flex-row gap-4 md:gap-6 items-center justify-center flex-1">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive
                      ? "text-green-600 font-semibold"
                      : "text-gray-600 hover:text-green-600"
                  }
                  // onClick={() => setOpen(false)}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/listed"
                  className={({ isActive }) =>
                    isActive
                      ? "text-green-600 font-semibold"
                      : "text-gray-600 hover:text-green-600"
                  }
                  // onClick={() => setOpen(false)}
                >
                  Listed Books
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/pages"
                  className={({ isActive }) =>
                    isActive
                      ? "text-green-600 font-semibold"
                      : "text-gray-600 hover:text-green-600"
                  }
                  // onClick={() => setOpen(false)}
                >
                  Pages to Read
                </NavLink>
              </li>
            </ul>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-3 mt-4 md:mt-0 md:ml-6 justify-center">
              <button className="bg-green-500 text-white px-4 py-1 rounded">
                Sign In
              </button>
              <button className="bg-sky-400 text-white px-4 py-1 rounded">
                Sign Up
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
