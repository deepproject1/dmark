import React, { useEffect, useState } from "react";
import useAuth from "../../Hooks/useAuth";
import axios from "axios";

const Dashboard = () => {
  const { user } = useAuth();
  const [totalCourses, setTotalCourses] = useState(null);
  const [enrollCount, setEnrollCount] = useState(null);

  useEffect(() => {
    // Fetch total courses
    axios
      .get("http://localhost:5000/courses")
      .then((res) => {
        const courses = res.data || [];
        setTotalCourses(courses.length);
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
        setTotalCourses(0);
      });

    // Fetch total enrollments
    axios
      .get("http://localhost:5000/enroll")
      .then((res) => {
        const enrollments = res.data?.data || [];
        setEnrollCount(enrollments.length);
      })
      .catch((err) => {
        console.error("Error fetching enrollments:", err);
        setEnrollCount(0);
      });
  }, []);

  const stats = [
    {
      title: "Total Courses",
      value: totalCourses !== null ? totalCourses : "—",
      change: "+15%",
      trend: "up",
    },
    {
      title: "Active Courses",
      value: totalCourses !== null ? totalCourses : "—",
      change: "+5%",
      trend: "up",
    },
    {
      title: "Total Enrollments",
      value: enrollCount !== null ? enrollCount : "—",
      change: "+12%",
      trend: "up",
    },
    {
      title: "Total user",
      value: 14,
      change: "-4%",
      trend: "down",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Welcome back, {user?.displayName || "Instructor"}!
        </h1>
        <p className="text-gray-600">
          Here's what’s happening with your courses today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-lg shadow hover:shadow-md transition"
          >
            <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
            <div className="flex items-baseline mt-2">
              <span className="text-2xl font-bold text-gray-800">
                {stat.value}
              </span>
              <span
                className={`ml-2 text-sm font-medium ${
                  stat.trend === "up" ? "text-green-500" : "text-red-500"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ... rest of your sections (Recent Activity, User Info, etc.) remain unchanged */}
    </div>
  );
};

export default Dashboard;
