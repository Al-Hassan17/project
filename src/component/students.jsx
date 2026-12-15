import { Link, Outlet } from "react-router-dom";
import Studentnav from "../navs/studentnav"; 

const Students = () => {
  return (
    <div>
      {/* Your navbar stays visible across child pages */}
      <Studentnav />

  

      {/* Matched child route renders right here */}
      <section className="pl-64">
        <Outlet />
      </section>
    </div>
  );
};

export default Students;