const Resume = require("../models/Resume");

exports.createResume = async(req ,res) => {
    try{
         const existingResume = await Resume.findOne({ userID: req.user.id });
        if (existingResume) {
            return res.status(400).json({ message: "Resume already exists. Use update instead." });
        }

        const {personalInfo , education , experience , projects , skills , certifications} = req.body;
        
        const newResume = new Resume({
            userID : req.user.id , 
            personalInfo , 
            education , 
            experience , 
            projects , 
            skills , 
            certifications
        });

        await newResume.save();
        res.status(201).json({message : "Resume created successfully " , resume : newResume});


}catch(error){
    res.status(500).json({message : error.message});
}
};

exports.getResume = async (req, res) => {
    try{
        const resume  = await Resume.findOne({userID : req.user.id});

    if(!resume) {
        return res.status(404).json({message : "Resume Not Found"});
    }

    res.status(200).json({resume});
    } catch (error){
    res.status(500).json({message : error.message});
    }

};

exports.updateResume = async (req ,res) => {
    try {
        const updatedResume = await Resume.findOneAndUpdate(
            {userID : req.user.id},
            req.body , 
            {new : true}
        );

        if(!updatedResume){
            return res.status(404).json({message : "Resume Not Found"});
        }
        res.status(200).json({message : "Resume updated Successfully" , resume : updatedResume})
    } catch (error){
        res.status(500).json({message : error.message});
    }
};

exports.deleteResume = async (req,res) => {
    try{
        const deletedResume = await Resume.findOneAndDelete({userID : req.user.id});

        if(!deletedResume){
            return res.statsu(404).json({message : "Resume Not Found"});
        }

        res.status(200).json({message : "Resume deleted Successfully"});
    } catch (error) {
        res.status(500).json({message : error.message});
    }

};