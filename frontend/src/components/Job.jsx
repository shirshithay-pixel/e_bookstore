import React from "react";

function Job() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-slate-900 dark:text-white px-4">
      <div className="bg-white dark:bg-slate-800 shadow-lg rounded-lg p-8 w-full max-w-2xl">

        <h2 className="text-3xl font-bold text-center mb-6 text-pink-600">
          Job Opportunities
        </h2>

        <p className="text-gray-700 dark:text-gray-300 text-center mb-6">
          Join our bookstore team! We’re looking for passionate, friendly and hardworking people.
        </p>

        <div className="space-y-4">
          {/* Job 1 */}
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold">Sales Associate</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Help customers, manage billing, and organize shelves.
            </p>
          </div>

          {/* Job 2 */}
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold">Inventory Assistant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Manage book stock, check deliveries, and update records.
            </p>
          </div>

          {/* Job 3 */}
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold">Delivery Partner</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Deliver online orders to nearby locations.
            </p>
          </div>
        </div>

        <p className="text-center mt-6 text-sm text-gray-600 dark:text-gray-300">
          To apply, email your resume to{" "}
          <span className="font-semibold text-pink-500">jobs@bookstore.com</span>
        </p>

      </div>
    </div>
  );
}

export default Job;
