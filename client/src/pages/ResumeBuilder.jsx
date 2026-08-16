import { useState } from "react";
import API from "../api/axios";
import "./ResumeBuilder.css";

function ResumeBuilder() {

    const [personalInfo, setPersonalInfo] = useState({
        fullName: "",
        email: "",
        phone: "",
        linkedin: "",
        github: "",
        portfolio: ""

    });

    const [education, setEducation] = useState([
        {
            institution: "",
            degree: "",
            startYear: "",
            endYear: "",
            cgpa: ""
        }
    ]);

    const [experience, setExperience] = useState(
        [{
            company: "",
            role: "",
            startDate: "",
            endDate: "",
            description: ""
        }]
    );

    const [projects, setProjects] = useState(
        [{
            title: "",
            techStack: "",
            description: "",
            link: ""
        }]
    );

    const [skills, setSkills] = useState([]);
    const [certifications, setCertification] = useState([]);

    const handlePersonalInfoChange = (e) => {
        const { name, value } = e.target;
        setPersonalInfo({ ...personalInfo, [name]: value })
    };

    const handleEducationChange = (index, e) => {
        const { name, value } = e.target;
        const updatedEducation = [...education];
        updatedEducation[index][name] = value;
        setEducation(updatedEducation);
    }

    const handleExperienceChange = (index, e) => {
        const { name, value } = e.target;
        const updatedExperience = [...experience];
        updatedExperience[index][name] = value;
        setExperience(updatedExperience);
    }

    const handleProjectChange = (index, e) => {
        const { name, value } = e.target;
        const updatedProjects = [...projects];
        updatedProjects[index][name] = value;
        setProjects(updatedProjects);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const resumeData = {
                personalInfo,
                education,
                experience,
                projects,
                skills,
                certifications
            };

            const res = await API.post("/resume/create", resumeData);
            console.log(res.data);
            alert("Resume Created Successfully!");
        } catch (error) {
            console.log(error);
            alert("Something Went Wrong");
        }
    };

    return (
        <form className="builder-container" onSubmit={handleSubmit}>
            <h2 className="builder-title">Resume Builder</h2>

            <h3 className="builder-section-title">Personal Info</h3>

            <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={personalInfo.fullName}
                onChange={handlePersonalInfoChange}
            />
            <input type="email"
                name="email"
                placeholder="Email"
                value={personalInfo.email}
                onChange={handlePersonalInfoChange}
            />
            <input type="tel"
                name="phone"
                placeholder="Phone"
                value={personalInfo.phone}
                onChange={handlePersonalInfoChange}
            />
            <input type="text"
                name="linkedin"
                placeholder="Linkedin"
                value={personalInfo.linkedin}
                onChange={handlePersonalInfoChange}
            />
            <input type="text"
                name="github"
                placeholder="Git Hub"
                value={personalInfo.github}
                onChange={handlePersonalInfoChange}
            />
            <input type="text"
                name="portfolio"
                placeholder="Portfolio"
                value={personalInfo.portfolio}
                onChange={handlePersonalInfoChange}
            />

            <h3 className="builder-section-title">Education</h3>
            {education.map((edu, index) => (
                <div className="builder-entry" key={index}>
                    <input type="text"
                        name="institution"
                        placeholder="Institution"
                        value={edu.institution}
                        onChange={(e) => handleEducationChange(index, e)}
                    />
                    <input type="text"
                        name="degree"
                        placeholder="Degree"
                        value={edu.degree}
                        onChange={(e) => handleEducationChange(index, e)}
                    />
                    <input type="text"
                        name="startYear"
                        placeholder="Start year"
                        value={edu.startYear}
                        onChange={(e) => handleEducationChange(index, e)}
                    />
                    <input type="text"
                        name="endYear"
                        placeholder="End Year"
                        value={edu.endYear}
                        onChange={(e) => handleEducationChange(index, e)}
                    />
                    <input type="number"
                        name="cgpa"
                        placeholder="CGPA"
                        value={edu.cgpa}
                        onChange={(e) => handleEducationChange(index, e)}
                    />
                </div>
            )

            )}

            <h3 className="builder-section-title">Experience</h3>
            {experience.map((exp, index) => (
                <div className="builder-entry" key={index}>
                    <input type="text"
                        placeholder="Company"
                        name="company"
                        value={exp.company}
                        onChange={(e) => handleExperienceChange(index, e)}
                    />

                    <input type="text"
                        placeholder="Role"
                        name="role"
                        value={exp.role}
                        onChange={(e) => handleExperienceChange(index, e)}
                    />

                    <input type="text"
                        placeholder="Start Date"
                        name="startDate"
                        value={exp.startDate}
                        onChange={(e) => handleExperienceChange(index, e)}
                    />

                    <input type="text"
                        placeholder="End Date"
                        name="endDate"
                        value={exp.endDate}
                        onChange={(e) => handleExperienceChange(index, e)}
                    />

                    <textarea
                        placeholder="desc"
                        name="description"
                        value={exp.description}
                        onChange={(e) => handleExperienceChange(index, e)} />

                </div>
            ))}

            <h3 className="builder-section-title">Projects</h3>
            {projects.map((proj, index) => (
                <div className="builder-entry" key={index}>
                    <input type="text"
                        placeholder="Title"
                        name="title"
                        value={proj.title}
                        onChange={(e) => handleProjectChange(index, e)}
                    />

                    <input type="text"
                        placeholder="Tech Stack"
                        name="techStack"
                        value={proj.techStack}
                        onChange={(e) => handleProjectChange(index, e)}
                    />

                    <textarea
                        placeholder="desc"
                        name="description"
                        value={proj.description}
                        onChange={(e) => handleProjectChange(index, e)} />

                    <input type="text"
                        placeholder="Link"
                        name="link"
                        value={proj.link}
                        onChange={(e) => handleProjectChange(index, e)}
                    />
                </div>
            ))}

            <h3 className="builder-section-title">Skills</h3>
            <input
                type="text"
                placeholder="Enter skills separated by commas (e.g. React , Node.js)"
                value={skills.join(", ")}
                onChange={(e) => setSkills(e.target.value.split(",").map(s => s.trim()))}
            />

            <h3 className="builder-section-title">Certifications</h3>
            <input type="text"
                placeholder="Enter certification separated by commas"
                value={certifications.join(", ")}
                onChange={(e) => setCertification(e.target.value.split(", ").map(c => c.trim()))}
            />

            <button className="submit-btn" type="submit">Create Resume</button>
        </form>


    );

}

export default ResumeBuilder;


