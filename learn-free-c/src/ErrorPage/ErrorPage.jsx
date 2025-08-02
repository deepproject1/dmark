import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-6xl font-bold text-orange-500 mb-4">404</h1>
      <p className="text-lg text-gray-700 mb-6">Oops! The page you're looking for doesn't exist.</p>
      <Link
        to="/courses"
        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded font-semibold"
      >
        Back to Courses
      </Link>
    </div>
  );
};

export default ErrorPage;
