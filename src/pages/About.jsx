import React, { useState } from "react";
import professorImage from "../assets/professor.jpg";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const CollapsibleSection = ({ title, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b pb-4">
      <button
        className="flex items-center justify-between w-full text-left text-xl font-semibold text-blue-800 py-2 focus:outline-none"
        onClick={() => setOpen(!open)}
      >
        {title}
        {open ? <FaChevronUp /> : <FaChevronDown />}
      </button>
      {open && (
        <div className="mt-4 text-gray-700 whitespace-pre-line leading-relaxed space-y-4 font-light">
          {children}
        </div>
      )}
    </div>
  );
};

const About = () => {
  return (
    <div className="bg-white text-gray-800 py-10 px-6 md:px-16 max-w-7xl mx-auto space-y-12 font-sans">
      <section className="text-center space-y-4">
        <img
          src={professorImage}
          alt="Professor"
          className="w-40 h-40 mx-auto rounded-full object-cover shadow-lg"
        />
        <h1 className="text-4xl font-bold">Dr. Jagpreet Singh</h1>
        <p className="text-lg text-gray-600"> Professor, School of Computer Science and Engineering,IIT Ropar </p>
        <a
          href="/cv_adjunct-1.pdf"
          download
          className="mt-3 inline-block bg-blue-700 text-white px-4 py-2 rounded shadow hover:bg-blue-800 transition"
        >
          Download Full CV
        </a>
      </section>

      <CollapsibleSection title="Post PhD Experience">
        <p>
<b>March 2024 - till now</b><br/>
Assistant Professor (Level-13A1), Department of Computer Science & Engineering, Indian Institute of Technology Ropar, Rupnagar, Punjab, India.<br/><br/>
<b>August 2022 – March 2024</b><br/>
Assistant Professor (Level-12), Department of Computer Science & Engineering, Indian Institute of Technology Ropar, Rupnagar, Punjab, India.<br/><br/>
<b>March 2021 – August 2022</b><br/>
Assistant Professor (Level-12), Department of Information Technology, Indian Institute of Information Technology, Allahabad, Uttar Pradesh, India.<br/><br/>
<b>May 2015 – March 2021</b><br/>
Assistant Professor (On contract), Department of Information Technology, Indian Institute of Information Technology, Allahabad, Uttar Pradesh, India.<br/><br/>
<b>September 2016 – August 2017</b> (On leave from IIIT Allahabad) (Swiss Government Excellence Fellowship)<br/>
Senior Researcher, Systems Group, Department of Computer Science, ETH Zurich, Switzerland.<br/><br/>
<b>January 2015 – May 2015</b><br/>
Adhoc Visiting Faculty, Department of Information Technology, Indian Institute of Information Technology, Allahabad, Uttar Pradesh, India.
        </p>
      </CollapsibleSection>

      <CollapsibleSection title="Education">
        <p>
<b>PhD (Computer Science & Engg.)</b><br/>
Indian Institute of Technology (IIT) Ropar, India<br/>
July 2010 - March 2015 (Thesis Defended on March 23, 2015)<br/>
Thesis Title: Duplication based static scheduling of task graphs on heterogeneous multiprocessors<br/><br/>
<b>M.S. (Software Systems)</b><br/>
Birla Institute of Technology & Sciences (BITS), Pilani, India June 2009<br/>
Thesis Title: Investigations of routing protocols in MANET<br/><br/>
<b>B. Tech. (Computer Science & Engineering)</b><br/>
Punjab Technical University, Jalandhar, India, July 2003<br/><br/>
<b>Senior Secondary Examination (10 + 2)</b> May 1999<br/>
<b>Matriculation Examination (10th)</b> May 1997<br/>
Punjab School Education Board, Punjab, India
        </p>
      </CollapsibleSection>

      

      
      <CollapsibleSection title="Experience (7 years, before PhD)">
        <p>
<b>July 2009 – July 2010 (1 year)</b><br/>
Assistant Professor, Department of Computer Science & Engineering, Guru Teg Bahadur Khalsa Institute of Engineering & Technology, Malout, Punjab, India.<br/><br/>
<b>May 2006 – July 2009 (3 years 3 months)</b><br/>
Lecturer, Department of Computer Science & Engineering, Guru Teg Bahadur Khalsa Institute of Engineering & Technology, Malout, Punjab, India.<br/><br/>
<b>August 2003 – May 2006 (2 years 9 months)</b><br/>
Lecturer, Department of Computer Science & Engineering, Bhai Maha Singh College of Engineering, Muktsar, Punjab, India.
        </p>
      </CollapsibleSection>

      <CollapsibleSection title="Scholarships and Activities">
        <p>
• Delivered a talk on “IoT Testbed and Sustainability” at NIT Hamirpur March 2025.<br/>
• Delivered a talk on “IoT in Agriculture” at Chandigarh Group of Colleges Landran, Punjab, July 2024 and Punjabi University, Patiala, India, November 2024.<br/>
• Delivered a talk on “Data Collection with IoT” at CSIR sponsored Two Days National Seminar held at Chandigarh Group of Colleges Jhanjeri, Punjab, April 4, 2024.<br/>
• Served as a subject coordinator for PMRF annual review 2023, 2024.<br/>
• Served in Technical Program Committee for EduHIPC 2021, 2022, 2023, 2024, IndoSys 2025.<br/>
• Delivered talks at various events viz: FDP on IoT at IIIT Allahabad Dec. 2020, RTSIoT-2021 University of Mysore.<br/>
• Awarded with Swiss Government Excellence Fellowship to do Postdoctorate at ETH Zurich, Switzerland from September 2016 to August 2017.<br/>
• Presented posters/papers at following conferences: ETH Zurich-Industry Symposium 2017, JSSPP (with IPDPS) 2015, HPC SpringSim 2014, HiPC 2011.<br/>
• Attended MSR IoT Summer School 2016 at IISc Bangalore.<br/>
• Awarded MHRD Fellowship for PhD at IIT Ropar from July 2010 to November 2014.<br/>
• Served as a reviewer for IEEE Access, IEEE Transactions on Parallel and Distributed Systems, Journal of Parallel and Distributed Computing, Confluence 2014, HiPC SRS 2013, ICCT 2012.<br/>
• Organized and attended a two days tutorial on Introduction to Mobile Systems and Wireless Sensor Networks by Dr. Dharma P. Agrawal (University of Cincinnati) held at IIT Ropar from May 5-6, 2014.<br/>
• Stood 5th in the Senior Secondary Examination (10+2), 1999, Punjab School Education Board with 86.22% of marks.<br/>
• Attended a three day Research Promotion Workshop on Introduction to Graph and Geometric Algorithms from 28 – 30 October 2010 held at Thapar University, Patiala organized by TIFR, Mumbai.
        </p>
      </CollapsibleSection>
    </div>
  );
};

export default About;
