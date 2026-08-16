const   Resume = require("../models/Resume");
const { calculateATSScore , resumeToText} = require("../utils/atsScorer");

exports.getATSScore = async (req,res) => {
        try{
            const {jobDescription} = req.body;

            const resume = await Resume.findOne({ userID : req.user.id});

            if(!resume) {
                return res.status(404).json({message : "Resume Not Found"});
            }
            const resumeText = resumeToText(resume);
            const score = calculateATSScore(resumeText , jobDescription);

            res.status(200).json({atsScore : score + "%"});
        }catch(error){
            res.status(500).json({message : error.message});
        }
};