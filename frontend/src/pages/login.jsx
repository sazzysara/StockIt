import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import API from "../components/FormSchema/api";

function Login() {

    const navigate=useNavigate();
    const[logindata,setLogindata]=useState( {
        email:"",
        password:""
    });
    const location=useLocation();
    const registerdata=location.state

    const handlesubmit=async(e)=> {
        e.preventDefault();

    try{
        const response=await API.post("/api/users/login",logindata)
        if(response.data.success===true){
          localStorage.setItem("token", response.data.token)
          alert("Login successful")
          navigate("/dashboard",{state:response.data.ldata})
        }
    }
    catch(error){
      console.log(error.response.data)
    }

    
        
    }
    function handlechange(e) {
    setLogindata({
        ...logindata,
        [e.target.name]:e.target.value
    });
    }
    function Print(){
        console.log(logindata)
    }
  
    
  return (

  <>
  
<form onSubmit={handlesubmit}>
    <div className="flex justify-center items-center min-h-screen">
      <div className="border-2 border-purple-500 flex flex-col justify-center items-center gap-3">
         <label className="font-bold">Name</label>
         <input type="email" required id="email" placeholder="username" name="email"  onChange={handlechange}></input>
         <label className="font-bold">Password</label>
         <input type="password" required placeholder="Enter your password" name="password"  onChange={handlechange}></input>
         {/* <button type="submit" onClick={()=>console.log(email,pass)}>Submit</button> */}
         <button type="submit" >submit</button>

      </div>
    </div>
</form>
  </>
  );
}
export default Login;