import {Link , useNavigate } from "react-router-dom"
import "./Dashboard.css";

function Dashboard(){
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return(
        <div className="dashboard-container"> 
            <h1 className="dashboard-title">Welcome to your Dashboard</h1>

            <nav className="dashboard-nav">
                <Link to="/resume-builder">Build/Edit Resume</Link>
                
                <Link to="/ats-checker">Check ATS score</Link>
               
                <Link to="/resume-preview">Preview Resume</Link>
            </nav>

            <button className="logout-btn" onClick={handleLogout}>logout</button>
        </div>
    );
}
export default Dashboard;