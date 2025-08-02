import React, { useEffect, useState } from "react";
import axios from "axios";

const Enrolled = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEnrollmentsAndCourses = async () => {
      try {
        const enrollRes = await axios.get("http://localhost:5000/enroll");
        const courseRes = await axios.get("http://localhost:5000/courses");

        const enrollments = enrollRes.data.data || [];
        const courses = courseRes.data.data || [];

        // Create a map of courseId => course
        const courseMap = new Map();
        courses.forEach((course) => {
          courseMap.set(course._id, course);
        });

        // Filter enrollments that match a course and add course title
        const mergedApplications = enrollments
          .map((enroll) => {
            const course = courseMap.get(enroll.courseId);
            if (!course) return null; // skip if no course match

            return {
              _id: enroll._id,
              name: enroll.name,
              email: enroll.email,
              courseTitle: course.title,
            };
          })
          .filter(Boolean); // remove nulls

        setApplications(mergedApplications);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch data");
        setLoading(false);
      }
    };

    fetchEnrollmentsAndCourses();
  }, []);

  if (loading) return <p className="text-center py-4">Loading applications...</p>;
  if (error) return <p className="text-center py-4 text-red-600">{error}</p>;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Enrolled Courses</h2>
      {applications.length === 0 ? (
        <p className="text-center text-gray-500">No enrollments found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table-auto w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-2">User Name</th>
                <th className="border px-4 py-2">Email</th>
                <th className="border px-4 py-2">Course Title</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(({ _id, name, email, courseTitle }) => (
                <tr key={_id}>
                  <td className="border px-4 py-2">{name}</td>
                  <td className="border px-4 py-2">{email}</td>
                  <td className="border px-4 py-2">{courseTitle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Enrolled;
