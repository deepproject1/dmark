// import { Toaster } from "react-hot-toast";
// import { Outlet } from "react-router-dom";
// import Footer from "./Footer";

// const Root = () => {
//   return (
//     <div>
//       <Outlet></Outlet>
//       <Footer />
//       <Toaster position="top-right" reverseOrder={false} />
//     </div>
//   );
// };

// export default Root;

import { Toaster } from "react-hot-toast";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar"; // Import your Navbar component

const Root = () => {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Include Navbar at the top */}
            <Navbar />
            
            {/* Main content area that grows to fill space */}
            <main className="flex-grow">
                <Outlet />
            </main>
            
            {/* Footer at the bottom */}
            <Footer />
            
            {/* Toast notifications */}
            <Toaster
                position="top-right"
                reverseOrder={false}
                toastOptions={{
                    // Customize toast styles
                    className: 'font-sans',
                    style: {
                        background: '#363636',
                        color: '#fff',
                    },
                    // Default durations
                    duration: 4000,
                    // Success/error styles
                    success: {
                        style: {
                            background: '#10B981', // green-500
                        },
                    },
                    error: {
                        style: {
                            background: '#EF4444', // red-500
                        },
                    },
                }}
            />
        </div>
    );
};

export default Root;