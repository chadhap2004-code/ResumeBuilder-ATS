import { useState } from "react";
import API from "../api/axios";

function ATSChecker(){
    const [jobDescription , setJobDescription] = useState("");
    const [score , setScore] = useState("");
    const [error , setError] = useState("");

    const handleCheck = async (e) => {
        e.preventDefault();

        try{
            const res = await API.post("/ats/score" , {jobDescription })
            setScore(res.data.atsScore);
            setError("");
        } catch (err){
            setError("something went wrong : resume not found")
            console.log(err);
        }
    };

    return(
        <div className="ats-checker">
            <h2 className="ats-title">ATS Score Checker</h2>
            <form onSubmit={handleCheck}>
                <textarea placeholder="Paste Job Desc" 
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={10}
                cols={50}/>
                <br />
                <button type="submit">Check Score</button>
            </form>

            {score && <h3 className="ats-score">Your ATS score : {score}</h3>}
            {error && <p  className="ats-error" style={{color : "red"}}>{error} </p>}
        </div>
    );
}

export default ATSChecker;