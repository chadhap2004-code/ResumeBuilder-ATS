import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./Auth.css";

function Login(){
    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
            e.preventDefault();
            try{
                const res = await API.post("/auth/login" , {email , password});
                console.log(res.data);

                localStorage.setItem("token", res.data.token);
                navigate("/dashboard");
            } catch (error){
                console.log(error);
            }
    };

    return(
        <div className="auth-container">
            <h2 className="auth-title">Login</h2>
            <form className="auth-form" onSubmit={handleSubmit}>
            <input
         type="email"
         placeholder="Email"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
             />
             <input type="password"
             placeholder="Password"
             value={password}
             onChange={(e) => setPassword(e.target.value)} />

             <button type="submit" >Login</button>
        </form>
        </div>
    );
}

export default Login;