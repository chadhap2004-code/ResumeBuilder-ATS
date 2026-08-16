import { useState, useEffect, useRef } from "react";
import API from "../api/axios";
import html2pdf from "html2pdf.js";
import "./ResumePreview.css";

function ResumePreview() {
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(true);
    const resumeRef = useRef();

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const res = await API.get("/resume/my-resume");
                setResume(res.data.resume);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchResume();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (!resume) return <p>No resume found. Please create one first.</p>;

    const downloadPDF = () => {
        const element = resumeRef.current;
        html2pdf().from(element).save("resume.pdf");
    };

    return (
        <div>
            <div className="resume-container" ref={resumeRef}>
                <div className="resume-header">
                    <h1 className="resume-name">{resume.personalInfo.fullName}</h1>
                    <p className="resume-contact">
                        {resume.personalInfo.email} | {resume.personalInfo.phone}
                    </p>
                    <p className="resume-contact">
                        {resume.personalInfo.linkedin} | {resume.personalInfo.github} | {resume.personalInfo.portfolio}
                    </p>
                </div>

                <div className="resume-section">
                    <h3 className="resume-section-title">Education</h3>
                    {resume.education.map((edu, index) => (
                        <div className="resume-entry" key={index}>
                            <p className="resume-entry-title">{edu.institution} — {edu.degree}</p>
                            <p className="resume-entry-subtitle">
                                {edu.startYear} - {edu.endYear} | CGPA: {edu.cgpa}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="resume-section">
                    <h3 className="resume-section-title">Experience</h3>
                    {resume.experience.map((exp, index) => (
                        <div className="resume-entry" key={index}>
                            <p className="resume-entry-title">{exp.company} — {exp.role}</p>
                            <p className="resume-entry-subtitle">{exp.startDate} - {exp.endDate}</p>
                            <p className="resume-entry-description">{exp.description}</p>
                        </div>
                    ))}
                </div>

                <div className="resume-section">
                    <h3 className="resume-section-title">Projects</h3>
                    {resume.projects.map((proj, index) => (
                        <div className="resume-entry" key={index}>
                            <p className="resume-entry-title">{proj.title}</p>
                            <p className="resume-entry-subtitle">{proj.techStack}</p>
                            <p className="resume-entry-description">{proj.description}</p>
                            <p className="resume-entry-subtitle">{proj.link}</p>
                        </div>
                    ))}
                </div>

                <div className="resume-section">
                    <h3 className="resume-section-title">Skills</h3>
                    <p className="skills-list">{resume.skills.join(", ")}</p>
                </div>

                <div className="resume-section">
                    <h3 className="resume-section-title">Certifications</h3>
                    <p className="skills-list">{resume.certifications.join(", ")}</p>
                </div>
            </div>

            <button className="download-btn" onClick={downloadPDF}>
                Download PDF
            </button>
        </div>
    );
}

export default ResumePreview;