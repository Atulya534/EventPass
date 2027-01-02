import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-4 md:px-8 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
      <Link to="/">
        <img
          src="/eventpass-logo.webp"
          alt="EventPass"
          className="w-44 sm:w-48 md:w-56 h-14 object-contain"
        />
      </Link>

      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-gray-700 font-medium text-sm sm:text-base">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;