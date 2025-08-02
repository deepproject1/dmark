import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

const EnrollPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // Load course details
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/courses/${id}`);
        if (!res.data) {
          navigate("/error");
        } else {
          setCourse(res.data);
          setLoading(false);
        }
      } catch (err) {
        navigate("/error");
      }
    };
    fetchCourse();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Load Razorpay script dynamically
  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // Validate form
      if (!formData.name || !formData.email) {
        throw new Error("Please fill all fields");
      }

      // Handle free enrollment (price = 0)
      if (course.price === 0) {
        const response = await axios.post(`http://localhost:5000/verify-payment`, {
          courseId: id,
          name: formData.name,
          email: formData.email,
          amount: 0
        });

        if (response.data.success) {
          setSuccess(true);
        } else {
          throw new Error("Free enrollment failed");
        }
        return;
      }

      // Handle paid enrollment
      const scriptLoaded = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      if (!scriptLoaded) {
        throw new Error("Payment gateway failed to load");
      }

      // Create order
      const orderResponse = await axios.post(`http://localhost:5000/create-order`, {
        amount: course.price * 100 // Convert to paise
      });

      if (!orderResponse.data?.id) {
        throw new Error("Failed to create payment order");
      }

      // Initialize Razorpay payment
      const options = {
        key: orderResponse.data.key,
        amount: orderResponse.data.amount,
        currency: "INR",
        name: `${course.title} Enrollment`,
        description: `Payment for ${course.title} course`,
        order_id: orderResponse.data.id,
        handler: async (response) => {
          try {
            // Verify payment
            const verifyResponse = await axios.post(`http://localhost:5000/verify-payment`, {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              courseId: id,
              name: formData.name,
              email: formData.email,
              amount: course.price * 100
            });

            if (verifyResponse.data.success) {
              setSuccess(true);
            } else {
              setError("Payment verification failed");
            }
          } catch (err) {
            setError("Payment verification error");
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
        },
        theme: {
          color: "#F97316",
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
          }
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
      setError(err.message || "Enrollment failed");
      console.error("Enrollment error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-orange-500 font-bold">
        Loading course details...
      </div>
    );
  }

  if (success) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center space-y-4 p-4">
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          <h2 className="text-2xl font-bold">
            Successfully enrolled in {course.title}!
          </h2>
          <p className="mt-2">
            {course.price > 0 ? (
              "Your payment was successful. Check your email for details."
            ) : (
              "Your free enrollment is confirmed."
            )}
          </p>
        </div>
        <div className="flex space-x-4">
          <Link
            to={`/courses/${id}`}
            className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            View Course
          </Link>
          <Link
            to="/courses"
            className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
          >
            Browse More Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="bg-orange-500 p-6 text-white">
          <h2 className="text-2xl font-bold">Enroll in {course.title}</h2>
          <p className="mt-1">
            {course.price > 0 ? (
              <span className="text-xl font-bold">Price: ₹{course.price}</span>
            ) : (
              <span className="text-green-200 font-medium">Free Course</span>
            )}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Enter your email"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-3 px-4 rounded-md font-medium text-white ${
              submitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-orange-500 hover:bg-orange-600"
            } transition-colors`}
          >
            {submitting ? (
              "Processing..."
            ) : course.price > 0 ? (
              `Pay ₹${course.price} Now`
            ) : (
              "Enroll for Free"
            )}
          </button>

          <div className="text-center text-sm text-gray-500 mt-4">
            By enrolling, you agree to our Terms of Service and Privacy Policy
          </div>
        </form>
      </div>
    </div>
  );
};

export default EnrollPage;