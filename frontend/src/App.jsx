
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Admin from "./pages/admin/adminLayout";
import AdminDashboard from "./pages/admin/admindashboard";
import Dashboard from "./pages/dashboard";
import StandardsDatabase from "./pages/admin/standardsDatabase";
import StandardsUpdates from "./pages/admin/standardsUpdates";
import UserManagement from "./pages/admin/userManagement";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route  path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/admin" element={<Admin/>} >
            <Route path="adminDashboard" element={<AdminDashboard/>} />
            <Route path="adminSettings" element={<AdminSettings/>} />
            <Route path="standardsdatabase" element={<StandardsDatabase/>} />
            <Route path="standardsupdates" element={<StandardsUpdates/>} />
            <Route path="usermanagement" element={<UserManagement/>} />
        </Route> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;
