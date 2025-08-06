import React from "react";

const ResearchProjects = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-10 px-6 md:px-16 text-gray-800">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-900">
        Sponsored Research Projects
      </h1>

      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-blue-800">
            Verified Communication Protocol Implementation for Internet of Things
          </h2>
          <p className="mt-2 text-gray-700">
            PI - Dr. Amit Kumar Dhar, IIT Bhilai and Co-PI - Dr. Jagpreet Singh IIT Ropar (36.68 Lakhs)<br />
            Funding Agency: C3iHUB IIT Kanpur<br />
            Duration: 2023-2026 (On-going)
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-blue-800">
            Scheduling of precedence tasks with DVFS and Duplication on heterogeneous multiprocessors
          </h2>
          <p className="mt-2 text-gray-700">
            Funding: Early Career Research Award (DST SERB)<br />
            Amount: ₹17,98,090 INR<br />
            Duration: 2019-2022 (Completed)
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResearchProjects;
