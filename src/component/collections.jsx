import { Link, Outlet } from "react-router-dom";
import Collectionnav from "../navs/collectionnav"; 

const Collections = () => {
  return (
    <div>
      {/* Your navbar stays visible across child pages */}
      <Collectionnav />

  

      {/* Matched child route renders right here */}
      <section>
        <Outlet />
      </section>
    </div>
  );
};

export default Collections;