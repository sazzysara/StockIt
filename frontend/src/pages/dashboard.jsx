import { useState } from "react";
import { useLocation } from "react-router-dom";


function Dashboard() {

    const location=useLocation();
    const[userdata,setUserdata]=useState("");
    function displaydata(){
        setUserdata(location.state)
        console.log(userdata)

    }
    const checkendpoint=async ()=>{
        const response =await API.get("/api/get");
        console.log(response.data.message);
    return(
        <>
        <button onClick={displaydata}>Display My login details</button>
        <div>{userdata.username}</div>
        <div>{userdata.password}</div>
        <button onClick={checkendpoint}>Button</button>
        </>
    )
}
}
export default Dashboard
