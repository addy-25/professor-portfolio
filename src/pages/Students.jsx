import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import professorImage from "../assets/professor.jpg";

const StudentCard = ({ name, image, details }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden transition duration-300 hover:shadow-xl">
      <div className="w-full flex justify-center mt-4">
        <img
          src={image}
          alt={name}
          className="w-40 h-40 rounded-full object-cover shadow-md"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-blue-900">{name}</h2>
          <button
            className="text-blue-700 hover:text-blue-900"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <FaChevronUp /> : <FaChevronDown />}
          </button>
        </div>
        {expanded && (
          <div className="mt-2 text-sm text-gray-700 whitespace-pre-line">
            {details}
          </div>
        )}
      </div>
    </div>
  );
};

const Students = () => {
  const completedStudents = [
    {
      name: "Sanchit Tyagi",
      image: professorImage,
      details:
        "PhD defended on September 14, 2024\nInstitute: IIIT Allahabad\nThesis Title: Static Scheduling of DAG tasks on Heterogeneous Voltage-frequency islands\nCo-supervisor: Dr. Navjot Singh, IIIT Allahabad",
    },
    {
      name: "Akash Kumar",
      image: professorImage,
      details:
        "PhD defended on April 11, 2024\nInstitute: IIIT Allahabad\nThesis Title: Investigations of the Battery-less Wireless Sensor Network\nAdministrative Supervisor: Dr. Pavan Chakraborti, IIIT Allahabad",
    },
    {
      name: "Manoj Kumar",
      image: professorImage,
      details:
        "PhD completed on April 7, 2022\nInstitute: Punjabi University, Patiala\nDesignation: Assistant Professor\nThesis Title: Energy and Thermal Aware Scheduling of Precedence Constrained Tasks in Heterogeneous Environment\nCo-supervisors: Prof. Lakhwinder Kaur, Dr. Sukhwinder Singh",
    },
    {
      name: "Sukhwinder Singh Sran",
      image: professorImage,
      details:
        "PhD completed on May 24, 2018\nInstitute: Punjabi University, Patiala\nDesignation: Assistant Professor\nThesis Title: Design of Energy Efficient Data Aggregation Technique in Wireless Sensor Networks\nCo-supervisor: Prof. Lakhwinder Kaur",
    },
  ];

 const ongoingStudents = [
  {
    name: "Ankur Jaiswal",
    image: professorImage,
    details:
      "PhD Scholar, IIIT Allahabad\nTitle: Design of Energy-Efficient UAV-Assisted Protocols for Data Acquisition and Power Transmission in Resource-Constrained IoT Networks\nCo-supervisor: Dr. Nabajyoti Mazumdar, IIIT Allahabad\nDefence seminar scheduled in July 2025",
  },
  {
    name: "Harasees Kaur",
    image: professorImage,
    details:
      "PhD Scholar, IIT Ropar\nJoined: August 2024\nCo-supervisor: Dr. Balwinder Sodhi, IIT Ropar",
  },
  {
    name: "Sahil Kumar",
    image: professorImage,
    details:
      "PhD Scholar, IIT Ropar\nJoined: January 2023",
  },
  {
    name: "Anupam Jain",
    image: professorImage,
    details:
      "PhD Scholar, IIIT Allahabad\nField of Research: Energy Aware Scheduling on NUCA architectures\nCo-supervisor: Dr. S. Venkatesan, IIIT Allahabad",
  },
];


  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4 md:px-16">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-900">
        PhD Students (Completed)
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
        {completedStudents.map((student, index) => (
          <StudentCard
            key={`completed-${index}`}
            name={student.name}
            image={student.image}
            details={student.details}
          />
        ))}
      </div>

      <h1 className="text-4xl font-bold text-center mb-10 text-green-800">
        PhD Students (Ongoing)
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {ongoingStudents.map((student, index) => (
          <StudentCard
            key={`ongoing-${index}`}
            name={student.name}
            image={student.image}
            details={student.details}
          />
        ))}
      </div>
    </div>
  );
};

export default Students;

