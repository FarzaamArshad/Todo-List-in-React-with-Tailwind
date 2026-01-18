import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-black px-6 py-4 shadow-md">
      <div className="flex items-center justify-between">
        <h1 className="text-white font-bold text-xl">Todo List</h1>

        {/* Hamburger */}
        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 items-center text-white font-semibold">
          <li><a href="#" className="hover:text-violet-200 transition">Home</a></li>
          <li><a href="#" className="hover:text-violet-200 transition">About</a></li>
          <li><a href="#" className="hover:text-violet-200 transition">Contact</a></li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden flex flex-col gap-4 mt-4 text-white font-semibold">
          <li><a href="#" className="hover:text-violet-200 transition">Home</a></li>
          <li><a href="#" className="hover:text-violet-200 transition">About</a></li>
          <li><a href="#" className="hover:text-violet-200 transition">Contact</a></li>
        </ul>
      )}
    </div>
  );
}
