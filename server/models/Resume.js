const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
    userID : {
        type : mongoose.Schema.Types.ObjectId , 
        ref : "User"
    },
    personalInfo : {
        fullName : String,
        email : String , 
        phone : String, 
        linkedin : String, 
        github : String, 
        portfolio: String
    }, 
    education : [{
        institution : String, 
        degree : String,
         startYear: String , 
         endYear: String , 
         cgpa: String
    }] ,
    experience : [{
        company: String , 
        role : String, 
        startDate : String, 
        endDate : String, 
        description: String
    }] , 
    projects : [{
        title: String , 
        techStack: String , 
        description : String, 
        link: String
    }] ,
    skills : [String ],
    certifications : [String ]
} , {timestamps : true})

module.exports = mongoose.model("Resume" , resumeSchema);