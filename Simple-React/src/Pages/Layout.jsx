import { Outlet } from "react-router-dom";
import NavBar from "./Navbar";
const Layout=()=>{
    return(
     <>
     <NavBar/>
     <main>
        <Outlet/>
     </main>
     </>
    );
}
export default Layout;