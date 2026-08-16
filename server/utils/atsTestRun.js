const { calculateATSScore, resumeToText } = require("./atsScorer");

const sampleResume = {
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
    experience: [
        { description: "Built REST APIs using Node.js and Express" }
    ],
    projects: [
        { description: "Developed a full-stack e-commerce app with React and MongoDB" }
    ]
};

const jdText = "Looking for a full-stack developer skilled in React, Node.js, and MongoDB with experience building REST APIs";

const resumeText = resumeToText(sampleResume);
console.log("Resume Text:", resumeText);

const score = calculateATSScore(resumeText, jdText);
console.log("Final ATS Score:", score + "%");