import { Link, Outlet } from "react-router-dom";

function Admin() {
    return ( 
        <div>
            <p>welcome Admin!</p>
            <nav>
                <Link to={"/admin/admindashboard"}>Dashboard</Link>
                <Link to={"/admin/standardsupdates"}>Standards Updates</Link>
                <br></br>
                <Link to={"/admin/standardsdatabase"}>Standards Database</Link>
                <br></br>
                <Link to={"/admin/usermanagement"}>User Management</Link>
    
            </nav>
        <Outlet/>
        </div>
     );
}

export default Admin;