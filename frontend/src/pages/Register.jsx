import { useNavigate } from "react-router-dom";
// import {useAuth} from "../context/AuthContext"
import { useState } from "react";
import API from "../api/axios";

function Register(){
  // const {login} = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({username: "", email: "", password: ""});
  const [error,setError] = useState("");

  const handleChange = (e) =>{
    setFormData((prev)=> ({...prev,[e.target.name]: e.target.value}));}
  
  const handleSubmit = async (e)=>{
    e.preventDefault();
    setError("");
    try{
      const res = await API.post("/auth/register",{
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });
      console.log("Registered:", res.data);
      alert("Registeration Successful!");
      navigate("/login");
    }
    catch(err){
      console.error("Registeration Failed: ",err.response?.data || err.message)
      setError("Registeration Failed, try a different email or username.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-grey-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Regitser</h2>
        {error && <p className="text-red-500">{error}</p>}
        <input
        className="w-full mb-3 p-2 border rounded"
        type="text"
        placeholder="Username"
        name="username"
        value={formData.username}
        onChange={handleChange}
        />
        <input
        className="w-full mb-3 p-2 border rounded"
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        />
        <input
        className="w-full mb-3 p-2 border rounded"
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        />
        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;

