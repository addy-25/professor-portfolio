import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { Link } from "react-router-dom"; 

const CollapsibleSection = ({ title, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b pb-6 mb-8">
      <button
        className="flex items-center justify-between w-full text-left text-xl font-semibold text-blue-800 py-2 focus:outline-none"
        onClick={() => setOpen(!open)}
      >
        {title}
        {open ? <FaChevronUp /> : <FaChevronDown />}
      </button>
      {open && (
        <div className="mt-4 text-gray-700 whitespace-pre-line leading-relaxed space-y-4">
          {children}
        </div>
      )}
    </div>
  );
};

const makeLinks = (entries) => {
  return entries.map((entry, idx) => (
    <p key={idx} className="mb-4">
      <Link
        to={`/publication/${entry.id || idx}`}
        className="text-blue-700 hover:text-green-500 hover:underline"
      >
        {`${idx + 1}. ${entry.text}`}
      </Link>
    </p>
  ));
};



const Publications = () => {
  const [typeFilter, setTypeFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState({ from: 2005, to: 2025 });
  const [selectedTags, setSelectedTags] = useState([]);
  const allTags = ["networking", "applications", "optimization","Quantum"];

  const journalEntries = [
    {
        id: "mandal2025",
      text: "Ujjal Mandal, Navroop Singh, Kartikay Singh, Vinit Nana Hagone, Jagpreet Singh, Anshu S. Anand, Ben T. Cox, Ratan K. Saha, Efficient implementations of a Born Series for computing photoacoustic field from a collection of erythrocytes, Photoacoustics, 2025.",
      link: "/publications/sample.pdf",
      type: "journal",
      year: 2025,
      tags: ["applications"],
      abstract: "Numerical implementation of the Born series procedure is a computationally expensive task...",
  bibtex: `@article{MANDAL2025100724,
  title = {Efficient implementations of a Born Series ...},
  journal = {Photoacoustics},
  ... }`
    },
    {
      text: "M. Donipati, A. Jaiswal, A. Hazra, N. Mazumdar and J. Singh, 'Optimizing UAV-Based Data Collection in IoT Networks With Dynamic Service Time and Buffer-Aware Trajectory Planning,' in IEEE Transactions on Network and Service Management, doi: 10.1109/TNSM.2024.3500778., 2024.",
      link: "/publications/sample.pdf",
      type: "journal",
      year: 2024,
      tags: ["networking"]
    },
    {
      text: "A. Kumar and J. Singh, 'Optimizing Location and Power of Chargers to Reduce Interference in Battery-Less WSNs,' in IEEE Sensors Journal, vol. 24, no. 16, pp. 26552-26563, 2024.",
      link: "/publications/sample.pdf",
      type: "journal",
      year: 2024,
      tags: ["optimization"]
    },
    {
      text: "A. Jaiswal, A. Kumar, A. Hazra, N. Mazumdar and J. Singh, 'Optimizing Power Beacon Deployment in Battery-Less Wireless Sensor Networks for Transforming E-Commerce,' in IEEE Transactions on Consumer Electronics, vol. 70, no. 4, pp. 6830-6837, Nov. 2024",
      link: "/publications/sample.pdf",
      type: "journal",
      year: 2024,
      tags: ["applications","Quantum"]
    }
  ];

  const conferenceEntries = [
    {
      text: "Sahil Kumar, Jagpreet Singh, Amit Kumar Dhar, and Vishal Krishna Singh. 2025. OpenIoT-Lab1: an Open Source cost-efficient sensor based Fog-IoT Testbed: An initial prototype. Proceedings of the 23rd ACM Conference on Embedded Networked Sensor Systems. Association for Computing Machinery, New York, NY, USA, 678–679, 2025. (Core: A*)",
      link: "/publications/sample.pdf",
      type: "conference",
      year: 2025,
      tags: ["networking"]
    },
    {
      text: "Sahil Kumar, Asad Alam, Shiva Koshta, and Jagpreet Singh. 2025. A Sustainable Scalable Self-configurable Sensor-based IoT Network. Proceedings of the 23rd ACM Conference on Embedded Networked Sensor Systems. Association for Computing Machinery, New York, NY, USA, 600–601, 2025. (Core: A*)",
      link: "/publications/sample.pdf",
      type: "conference",
      year: 2025,
      tags: ["applications"]
    },
    {
      text: "Ujjal Mandal, Jagpreet Singh, Ratan K Saha, 'On the Born series methods for solving inhomogeneous Helmholtz equation in biomedical photoacoustics,' in The European Conferences on Biomedical Optics, Munich, Germany, June 2023.",
      link: "/publications/sample.pdf",
      type: "conference",
      year: 2023,
      tags: ["optimization"]
    }
  ];

  const filterByYearAndTags = (entries) =>
    entries.filter(
      (entry) =>
        entry.year >= yearFilter.from &&
        entry.year <= yearFilter.to &&
        (selectedTags.length === 0 || selectedTags.every(tag => entry.tags?.includes(tag)))
    );

  const filteredJournals =
    typeFilter === "all" || typeFilter === "journal"
      ? filterByYearAndTags(journalEntries)
      : [];
  const filteredConferences =
    typeFilter === "all" || typeFilter === "conference"
      ? filterByYearAndTags(conferenceEntries)
      : [];

  return (
    <div className="bg-white text-gray-800 py-10 px-6 md:px-16 max-w-7xl mx-auto space-y-12 font-sans">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-8">Publications</h1>

      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <label className="flex items-center space-x-2">
          <span className="text-gray-700">From</span>
          <input
            type="number"
            value={yearFilter.from}
            min={2000}
            max={2100}
            onChange={(e) => setYearFilter({ ...yearFilter, from: +e.target.value })}
            className="border rounded px-2 py-1 w-20"
          />
        </label>
        <label className="flex items-center space-x-2">
          <span className="text-gray-700">to</span>
          <input
            type="number"
            value={yearFilter.to}
            min={2000}
            max={2100}
            onChange={(e) => setYearFilter({ ...yearFilter, to: +e.target.value })}
            className="border rounded px-2 py-1 w-20"
          />
        </label>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {allTags.map((tag) => (
          <label key={tag} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selectedTags.includes(tag)}
              onChange={() => {
                setSelectedTags((prev) =>
                  prev.includes(tag)
                    ? prev.filter((t) => t !== tag)
                    : [...prev, tag]
                );
              }}
              className="form-checkbox text-green-500"
            />
            <span className="capitalize text-gray-700">{tag}</span>
          </label>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <button
          onClick={() => setTypeFilter("all")}
          className={`px-4 py-2 rounded border ${
            typeFilter === "all" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setTypeFilter("journal")}
          className={`px-4 py-2 rounded border ${
            typeFilter === "journal" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          Journals
        </button>
        <button
          onClick={() => setTypeFilter("conference")}
          className={`px-4 py-2 rounded border ${
            typeFilter === "conference" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          Conference Papers
        </button>
      </div>

      {typeFilter !== "conference" && (
        <CollapsibleSection title="Journals">
          {makeLinks(filteredJournals)}
        </CollapsibleSection>
      )}

      {typeFilter !== "journal" && (
        <CollapsibleSection title="Conference Papers">
          {makeLinks(filteredConferences)}
        </CollapsibleSection>
      )}
    </div>
  );
};

export default Publications;
