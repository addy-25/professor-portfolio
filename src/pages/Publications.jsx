import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function parseBibtex(bibtex) {
  if (!bibtex || typeof bibtex !== "string") return null;
  const fields = {};
  const fieldRegex = /(\w+)\s*=\s*({([^}]*)}|"(.*?)")\s*,?/gs;
  let match;
  while ((match = fieldRegex.exec(bibtex)) !== null) {
    const key = match[1].toLowerCase();
    const raw = (match[3] ?? match[4] ?? "").trim();
    const clean = raw.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim();
    fields[key] = clean;
  }
  const headerMatch = bibtex.match(/^@\s*([^{(]+)\s*[{(]\s*([^,]+)\s*,/i);
  const entryType = headerMatch ? headerMatch[1].trim().toLowerCase() : undefined;
  const entryKey = headerMatch ? headerMatch[2].trim() : undefined;
  let authors = fields.author || fields.authors || "";
  if (authors) {
    const parts = authors.split(/\s+and\s+/i).map((p) => p.trim());
    authors = parts.join(", ");
  }
  let doi = fields.doi || "";
  if (!doi && fields.url) {
    const doiMatch = fields.url.match(/doi\.org\/(.+)$/i);
    if (doiMatch) doi = "https://doi.org/" + doiMatch[1];
    else doi = fields.url;
  } else if (doi && !/^https?:\/\//i.test(doi) && doi.includes("10.")) {
    doi = "https://doi.org/" + doi;
  }
  const title = fields.title || "";
  const venue = fields.journal || fields.booktitle || fields.publisher || "";
  const year = fields.year ? parseInt(fields.year, 10) : undefined;
  const abstract = fields.abstract || "";
  const pages = fields.pages ? `pp. ${fields.pages}` : "";
  const volume = fields.volume ? `vol. ${fields.volume}` : "";
  const authorsText = authors ? `${authors}. ` : "";
  const titleText = title ? `${title}. ` : "";
  const venueParts = [venue, volume, pages].filter(Boolean).join(", ");
  const venueText = venueParts ? `${venueParts}. ` : "";
  const yearText = year ? `${year}.` : "";
  const displayText = `${authorsText}${titleText}${venueText}${yearText}`.trim();
  return {
    entryType,
    entryKey,
    title,
    authors,
    year,
    doi,
    abstract,
    text: displayText || undefined
  };
}

const CollapsibleSection = ({ title, children }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="mb-8">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left text-2xl font-semibold text-blue-900 py-2 border-b"
      >
        {title}
        <span className="ml-4">{open ? <FaChevronUp /> : <FaChevronDown />}</span>
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
};

const CollapsiblePublication = ({ index, entry }) => {
  const [open, setOpen] = useState(false);
  const parsed = parseBibtex(entry.bibtex || "");
  const displayText = parsed?.text || "No title";
  const year = parsed?.year || "";
  const doi = parsed?.doi || "";
  const abstract = parsed?.abstract || "";

  return (
    <div className="mb-4 bg-white rounded-lg shadow-sm border overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full p-4 text-left flex justify-between items-start gap-4 hover:bg-gray-50 focus:outline-none"
        aria-expanded={open}
      >
        <div className="flex-1">
          <div className="text-sm text-gray-500 mb-1">{`${index}.`}</div>
          <div className="text-base md:text-lg font-medium text-blue-800 leading-snug">
            {displayText}
          </div>
        </div>
        <div className="flex-shrink-0 ml-4 flex items-center">
          <span className="text-sm text-gray-500 mr-3">{year}</span>
          <div className="text-gray-400">{open ? <FaChevronUp /> : <FaChevronDown />}</div>
        </div>
      </button>

      {open && (
        <div className="p-4 border-t bg-gray-50">
          {abstract ? (
            <div className="mb-3 text-gray-700 whitespace-pre-line leading-relaxed">
              <strong className="text-sm text-gray-800">Abstract:</strong>
              <p className="mt-2 text-sm">{abstract}</p>
            </div>
          ) : (
            <div className="mb-3 text-gray-600 text-sm">No abstract available.</div>
          )}

          <div className="flex flex-wrap gap-3 items-center mb-3">
            {doi ? (
              <a
                href={doi}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm"
              >
                View DOI / Article
              </a>
            ) : null}

            {entry.tags && entry.tags.length > 0 ? (
              <div className="ml-auto flex gap-2 flex-wrap">
                {entry.tags.map((t) => (
                  <span key={t} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

const Publications = () => {
  const [typeFilter, setTypeFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState({ from: 1900, to: 2100 });
  const [selectedTags, setSelectedTags] = useState([]);
  const allTags = ["networking", "applications", "optimization", "quantum"];

  const [journalEntries] = useState([
  {
    id: "mandal2025",
    bibtex: `@article{MANDAL2025100724,
title = {Efficient implementations of a Born Series for computing photoacoustic field from a collection of erythrocytes},
journal = {Photoacoustics},
volume = {43},
pages = {100724},
year = {2025},
issn = {2213-5979},
doi = {https://doi.org/10.1016/j.pacs.2025.100724},
url = {https://www.sciencedirect.com/science/article/pii/S2213597925000473},
author = {Ujjal Mandal and Navroop Singh and Kartikay Singh and Vinit Nana Hagone and Jagpreet Singh and Anshu S. Anand and Ben T. Cox and Ratan K. Saha},
keywords = {Helmholtz equation, Green’s function, Convergent Born series, Multiple scattering, Multi-thread/parallel computation, GPU computation},
abstract = {Numerical implementation of the Born series procedure is a computationally expensive task. Various computational strategies have been adopted and tested in this work for fast execution of the convergent Born series (CBS) algorithm for solving inhomogeneous Helmholtz equation in the context of biomedical photoacoustics (PAs). The PA field estimated by the CBS method for a solid circular disk approximating a red blood cell exhibits excellent agreement with the analytical result. It is observed that PA pressure map for a collection of red blood cells (mimicking blood) retains the signature of multiple scattering of acoustic waves by the acoustically inhomogeneous PA sources. The developed numerical tool realizing the CBS algorithm compatible with systems having multiple graphics processing units can be utilized further for accurate and fast estimation of the PA field for large tissue media.}
}`,
    tags: ["applications"]
  },
  {
    id:"entry2",
    bibtex:`@article{MAZUMDAR2022107934,
title = {A buffer-aware dynamic UAV trajectory design for data collection in resource-constrained IoT frameworks},
journal = {Computers and Electrical Engineering},
volume = {100},
pages = {107934},
year = {2022},
issn = {0045-7906},
doi = {https://doi.org/10.1016/j.compeleceng.2022.107934},
url = {https://www.sciencedirect.com/science/article/pii/S0045790622002130},
author = {Nabajyoti Mazumdar and Saugata Roy and Amitava Nag and Jyoti Prakash Singh},
keywords = {Ant colony optimization (ACO), Buffer aware, Data collector, Internet of things (IoT), IoT node (IN), Unmanned aerial vehicle (UAV)},
abstract = {The emergence of unmanned aerial vehicle (UAV)-enabled technology in the Internet of Things (IoT) era leads to a significant reduction in data collection delays when accumulating sensory data from ground IoT nodes (INs). As a flying data collector, the UAV hovers at a limited number of Access Points (APs) to collect data, outperforming ground data collectors in terms of transmission energy consumption, data delivery reliability, and timeliness. However, the INs have a finite amount of buffer capacity to store the data that must be collected before they overflow. As a result, the data gathering route for UAVs should be adaptable to INs’ buffer deadline in order to minimize data loss. In this paper, a buffer-aware dynamic UAV trajectory design protocol is proposed for data collection from resource-constrained INs. A distributed AP nomination strategy is proposed in order to reduce UAV hovering latency. Furthermore, using machine learning approaches, a modified ant colony optimization algorithm is constructed to minimize the data loss penalty due to buffer overflow. Finally, the performance of the proposed scheme is evaluated against several state-of-the-art protocols with regards to parameters such as data loss penalty, packet delivery ratio, and network lifetime.}
}`,
    tags:["applications","optimization"]
  }
  
]);


  const [conferenceEntries] = useState([
    {
      id: "openiot2025",
      bibtex: `@inproceedings{openiot2025,
title={OpenIoT-Lab1: an Open Source cost-efficient sensor based Fog-IoT Testbed: An initial prototype},
author={Sahil Kumar and Jagpreet Singh and Amit Kumar Dhar and Vishal Krishna Singh},
booktitle={Proceedings of the 23rd ACM Conference on Embedded Networked Sensor Systems},
year={2025}}`,
      tags: ["networking"]
    }
  ]);

  const filterByYearAndTags = (entries) =>
    entries.filter((entry) => {
      const parsed = parseBibtex(entry.bibtex || "");
      const year = parsed?.year || 0;
      if (year < yearFilter.from || year > yearFilter.to) return false;
      if (selectedTags.length === 0) return true;
      return selectedTags.every((tag) => entry.tags?.includes(tag));
    });

  const filteredJournals =
    typeFilter === "all" || typeFilter === "journal" ? filterByYearAndTags(journalEntries) : [];
  const filteredConferences =
    typeFilter === "all" || typeFilter === "conference"
      ? filterByYearAndTags(conferenceEntries)
      : [];

  return (
    <div className="bg-white text-gray-800 py-10 px-6 md:px-16 max-w-7xl mx-auto font-sans">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-8">Publications</h1>

      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <label className="flex items-center space-x-2">
          <span className="text-gray-700">From</span>
          <input
            type="number"
            value={yearFilter.from}
            onChange={(e) => setYearFilter({ ...yearFilter, from: +e.target.value })}
            className="border rounded px-2 py-1 w-20"
          />
        </label>
        <label className="flex items-center space-x-2">
          <span className="text-gray-700">To</span>
          <input
            type="number"
            value={yearFilter.to}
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
              onChange={() =>
                setSelectedTags((prev) =>
                  prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
                )
              }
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

      <CollapsibleSection title="Journals">
        {filteredJournals.length === 0 ? (
          <div className="text-center text-gray-500 py-8">No journal entries found.</div>
        ) : (
          filteredJournals.map((entry, idx) => (
            <CollapsiblePublication key={entry.id} index={idx + 1} entry={entry} />
          ))
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Conference Papers">
        {filteredConferences.length === 0 ? (
          <div className="text-center text-gray-500 py-8">No conference entries found.</div>
        ) : (
          filteredConferences.map((entry, idx) => (
            <CollapsiblePublication key={entry.id} index={idx + 1} entry={entry} />
          ))
        )}
      </CollapsibleSection>
    </div>
  );
};

export default Publications;
