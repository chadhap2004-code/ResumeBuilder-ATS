import { BrowserRouter , Route ,  Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ATSChecker from "./pages/ATSChecker";
import ResumeBuilder from "./pages/ResumeBuilder";
import ResumePreview from "./pages/ResumePreview";
function App(){

  return(
    <BrowserRouter>
    <Routes>
      <Route path="/signup" element={<Signup/>} />

      <Route path="/login" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/ats-checker" element  = {<ATSChecker/> } />
      <Route path="/resume-builder" element = {<ResumeBuilder />} />
      <Route path="/resume-preview" element = {<ResumePreview/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;