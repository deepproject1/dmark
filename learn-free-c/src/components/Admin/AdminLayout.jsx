// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect, useRef } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../../Hooks/useAuth";

const AdminLayout = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);

  const allowedEmails = ["tifikart@gmail.com", "contact.proplacer@gmail.com"];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logOut();
    navigate("/");
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleMenuItemClick = () => {
    setIsSidebarOpen(false);
  };

  // Unauthorized access handling
  if (!user || !allowedEmails.includes(user.email)) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="max-w-md p-8 bg-white rounded-lg shadow-lg text-center">
          <div className="text-orange-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-6">You are not authorized to view this page.</p>
          <Link to="/" className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-orange-600 text-white shadow-md fixed top-0 left-0 right-0 z-30">
        <button onClick={toggleSidebar} className="text-2xl focus:outline-none">
          {isSidebarOpen ? "✖" : "☰"}
        </button>
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <div className="w-6"></div>
      </header>

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`w-64 bg-white shadow-lg h-screen z-20
        fixed top-0 left-0 transform transition-transform duration-300 ease-in-out 
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="p-4 h-full flex flex-col pt-20 md:pt-4">
          <div className="mb-8 p-4 bg-orange-600 rounded-md text-white text-center">
            <h2 className="text-xl font-bold">Admin Dashboard</h2>
            <p className="text-orange-100 text-sm">Welcome, {user?.displayName || "Admin"}</p>
          </div>

          <nav className="flex-1 space-y-2">
            <Link
              to="/admin"
              onClick={handleMenuItemClick}
              className="flex items-center p-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md transition"
            >
              <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z..." />
              </svg>
              Dashboard
            </Link>

            <Link
              to="/admin/productform"
              onClick={handleMenuItemClick}
              className="flex items-center p-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md transition"
            >
              <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Product Form
            </Link>

            <Link
              to="/admin/enroll"
              onClick={handleMenuItemClick}
              className="flex items-center p-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md transition"
            >
              <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2..." />
              </svg>
              Enroll Course
            </Link>

            <Link
              to="/admin/all-product"
              onClick={handleMenuItemClick}
              className="flex items-center p-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md transition"
            >
              <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5..." />
              </svg>
              All Product
            </Link>

            <Link
              to="/"
              onClick={handleMenuItemClick}
              className="flex items-center p-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md transition"
            >
              <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2..." />
              </svg>
              Home
            </Link>
          </nav>

          <div className="mt-auto p-4">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center p-3 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition"
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4..." />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 overflow-auto pt-16 md:pt-4 md:ml-64">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
