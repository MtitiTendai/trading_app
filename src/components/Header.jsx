import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/tr_logo.jpg";
import { logout, getToken, getUser } from "../services/authService";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false); // Mobile menu
  const [dropdown, setDropdown] = useState(""); // Dropdown
  const [isLoggedIn, setIsLoggedIn] = useState(!!getToken());
  const [user, setUser] = useState(null); // Store user info
  const navigate = useNavigate();

  useEffect(() => {
    const checkLogin = () => {
      const token = getToken();
      setIsLoggedIn(!!token);
      if (token) fetchUser();
    };
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  const fetchUser = async () => {
    try {
      const data = await getUser(); // Should return { name, email, photo }
      setUser(data);
    } catch (err) {
      console.error("Error fetching user info:", err);
    }
  };

  useEffect(() => {
    if (isLoggedIn) fetchUser();
  }, [isLoggedIn]);

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
    setUser(null);
    navigate("/login");
  };

  const menuItems = [
    {
      name: "Home",
      path: "/",
      dropdown: [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Market Trends", path: "/market" },
      ],
    },
    {
      name: "Investments",
      path: "/investments",
      dropdown: [
        { name: "Make Investment", path: "/invest" },
        { name: "My Investments", path: "/my-investments" },
      ],
    },
    {
      name: "Referrals",
      path: "/referrals",
      dropdown: [
        { name: "Invite Friends", path: "/invite" },
        { name: "My Bonuses", path: "/bonuses" },
      ],
    },
  ];

  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-20 w-20 rounded" />
            <div className="text-2xl font-bold tracking-wide text-green-400">
              Ubuntu Botho Community Investment
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 relative items-center">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => setDropdown(item.name)}
                onMouseLeave={() => setDropdown("")}
              >
                <Link
                  to={item.path}
                  className="hover:text-green-400 font-semibold px-3 py-2"
                >
                  {item.name}
                </Link>

                {dropdown === item.name && (
                  <div className="absolute top-full left-0 bg-gray-800 mt-2 rounded shadow-lg py-2 w-48 z-50">
                    {item.dropdown.map((sub, idx) => (
                      <Link
                        key={idx}
                        to={sub.path}
                        className="block px-4 py-2 hover:bg-gray-700 hover:text-green-400"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Profile / Login & Open Account */}
            <div className="ml-4">
              {!isLoggedIn ? (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="ml-2 px-4 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-300"
                  >
                    Open Account
                  </Link>
                </>
              ) : (
                <div className="relative">
                  <img
                    src={user?.photo || "/default-profile.png"}
                    alt="Profile"
                    className="h-10 w-10 rounded-full cursor-pointer"
                    onClick={() =>
                      setDropdown(dropdown === "profile" ? "" : "profile")
                    }
                  />
                  {dropdown === "profile" && (
                    <div className="absolute right-0 mt-2 w-40 bg-gray-800 rounded shadow-lg py-2 z-50">
                      <p className="px-4 py-2 text-white">{user?.name}</p>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-red-600 hover:text-white"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden flex items-center"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 space-y-2">
          {menuItems.map((item) => (
            <div key={item.name}>
              <Link to={item.path} className="block py-2 hover:text-green-400">
                {item.name}
              </Link>
              {item.dropdown.map((sub, idx) => (
                <Link
                  key={idx}
                  to={sub.path}
                  className="block pl-4 py-1 text-sm hover:text-green-300"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          ))}

          {!isLoggedIn ? (
            <>
              <Link to="/login" className="block py-2 hover:text-green-400">
                Login
              </Link>
              <Link to="/signup" className="block py-2 hover:text-green-400">
                Open Account
              </Link>
            </>
          ) : (
            <div className="flex items-center space-x-2 mt-2">
              <img
                src={user?.photo || "/default-profile.png"}
                alt="Profile"
                className="h-10 w-10 rounded-full cursor-pointer"
                onClick={() =>
                  setDropdown(dropdown === "profile" ? "" : "profile")
                }
              />
              {dropdown === "profile" && (
                <div className="flex flex-col mt-2 w-full bg-gray-700 rounded shadow-lg py-2">
                  <p className="px-4 py-2 text-white">{user?.name}</p>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-red-600 hover:text-white"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
