import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const publications = [
  {
    id: "mandal2025",
    title:
      "Efficient implementations of a Born Series for computing photoacoustic field from a collection of erythrocytes",
    authors:
      "Ujjal Mandal, Navroop Singh, Kartikay Singh, Vinit Nana Hagone, Jagpreet Singh, Anshu S. Anand, Ben T. Cox, Ratan K. Saha",
    journal: "Photoacoustics, Volume 43, 2025",
    abstract:
      "Numerical implementation of the Born series procedure is a computationally expensive task. Various computational strategies have been adopted and tested in this work for fast execution of the convergent Born series (CBS) algorithm for solving inhomogeneous Helmholtz equation in the context of biomedical photoacoustics (PAs). The PA field estimated by the CBS method for a solid circular disk approximating a red blood cell exhibits excellent agreement with the analytical result. It is observed that PA pressure map for a collection of red blood cells (mimicking blood) retains the signature of multiple scattering of acoustic waves by the acoustically inhomogeneous PA sources. The developed numerical tool realizing the CBS algorithm compatible with systems having multiple graphics processing units can be utilized further for accurate and fast estimation of the PA field for large tissue media.",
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
  abstract = {Numerical implementation of the Born series procedure is a computationally expensive task...}
}`
  }
];

export default function PublicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const paper = publications.find((p) => p.id === id);

  if (!paper) {
    return (
      <div className="p-10 text-center text-red-700">
        <h2 className="text-2xl font-semibold">Publication not found</h2>
        <button
          onClick={() => navigate("/publications")}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleDownloadBibtex = () => {
  const filename = `${paper.title
    .replace(/[^a-z0-9]/gi, "_")
    .replace(/_+/g, "_")
    .toLowerCase()}_${paper.year || "bib"}.bib`;

  const blob = new Blob([paper.bibtex], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};


  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">{paper.title}</h1>
      <p className="text-md text-gray-700 mb-2">
        <strong>Authors:</strong> {paper.authors}
      </p>
      <p className="text-md text-gray-700 mb-6">
        <strong>Journal:</strong> {paper.journal}
      </p>

      <h2 className="text-xl font-semibold text-green-800 mb-2">Abstract</h2>
      <p className="bg-gray-100 p-4 rounded text-gray-800 leading-relaxed text-justify">
        {paper.abstract}
      </p>

      <button
        onClick={handleDownloadBibtex}
        className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded"
      >
        Download BibTeX
      </button>
    </div>
  );
}
