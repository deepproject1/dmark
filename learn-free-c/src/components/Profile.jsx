import React from 'react';
import useAuth from '../Hooks/useAuth';


const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
        <div className="p-6">
          <div className="flex items-center space-x-6">
            <img
              src={user?.photoURL || 'https://via.placeholder.com/100'}
              alt="User Avatar"
              className="w-24 h-24 rounded-full object-cover border-4 border-orange-400"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {user?.displayName || 'Anonymous User'}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {user?.email || 'No email available'}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-1">
                Account Info
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Membership since: <span className="font-medium">May 2024</span>
              </p>
              {/* Replace with dynamic join date if available */}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-1">
                Settings
              </h3>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                <li>Change password</li>
                <li>Update profile info</li>
                <li>Manage notification preferences</li>
              </ul>
            </div>

            {/* <div className="pt-4">
              <a
                href="/edit-profile"
                className="inline-block bg-orange-500 hover:bg-orange-600  text-white px-6 py-2 rounded-md transition disabled"
              >
                Edit Profile
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;