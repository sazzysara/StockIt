
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";


function Dashboard() {

    const location=useLocation();
    const[userdata,setUserdata]=useState({});
    

    useEffect(()=>{
        setUserdata(location.state);
    },[])
    
    const checkendpoint=async ()=>{
      
    }

    return(
       //<button onClick={displaydata}>Button</button>
    <>
    <div>{userdata.email}</div>
    <div>Welcome User</div>
   {/*hashed password <div>{userdata.password}</div>*/}
    <button onClick={checkendpoint}>Button</button>
    </>
            

    );
}
export default Dashboard;