import { useEffect, useState } from "react";
import useAuth from "../../Hooks/useAuth";

const MyCourse = () => {
  const { user } = useAuth();
  const [enrollData, setEnrollData] = useState([]);
  const [courseData, setCourseData] = useState([]);
  const [matchedCourses, setMatchedCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/enroll")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setEnrollData(data);
        else if (Array.isArray(data.data)) setEnrollData(data.data);
        else console.error("Invalid enroll data format", data);
      })
      .catch((err) => console.error("Error fetching enroll data:", err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/courses")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCourseData(data);
        else if (Array.isArray(data.data)) setCourseData(data.data);
        else console.error("Invalid courses data format", data);
      })
      .catch((err) => console.error("Error fetching courses data:", err));
  }, []);

  useEffect(() => {
    if (!user?.email || enrollData.length === 0 || courseData.length === 0) return;

    const userEnrolls = enrollData.filter(
      (enroll) => enroll.email?.toLowerCase() === user.email.toLowerCase()
    );

    const matched = userEnrolls
      .map((enroll) => {
        const id = enroll.courseId || enroll.course_id;
        return courseData.find((course) => course._id === id);
      })
      .filter(Boolean);

    setMatchedCourses(matched);
  }, [user, enrollData, courseData]);

  const handleViewClick = (courseId) => {
    alert(`View course details for course ID: ${courseId}`);
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
      <h1 className="bg-amber-400 text-xl md:text-2xl font-bold mb-6 p-3 rounded-lg text-center">
        My Enrolled Courses
      </h1>

      {matchedCourses.length === 0 ? (
        <p className="text-center text-gray-500">No courses found for your enrollment.</p>
      ) : (
        matchedCourses.map((course) => (
          <div
            key={course._id}
            className="transition-transform hover:scale-[1.01] hover:shadow-2xl"
            style={{
              display: "flex",
              background: "white",
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "1rem",
              marginBottom: "2rem",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              alignItems: "center",
              width: "100%",
              minHeight: "180px",
            }}
          >
            <img
              src={course.image}
              alt={course.title}
              style={{
                width: "180px",
                height: "100%",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <div style={{ flex: 1, padding: "0 1.5rem" }}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "0.3rem", fontWeight: "600" }}>
                {course.title}
              </h2>
              <p style={{ margin: "0.2rem 0" }}>
                <strong>Instructor:</strong> {course.instructor}
              </p>
              <p style={{ margin: "0.2rem 0" }}>
                <strong>Duration:</strong> {course.duration} hours
              </p>
              <p style={{ margin: "0.2rem 0" }}>
                <strong>Start Date:</strong> {course.startDate}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <button
                disabled
                style={{
                  padding: "0.6rem 1.2rem",
                  backgroundColor: "#ccc",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "not-allowed",
                  fontWeight: "bold",
                }}
              >
                Enrolled
              </button>
              <button
                disabled
                onClick={() => handleViewClick(course._id)}
                style={{
                  padding: "0.6rem 1.2rem",
                  backgroundColor: "#007bff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "not-allowed",
                  fontWeight: "bold",
                }}
              >
                View
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyCourse;