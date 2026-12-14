import { Link, Outlet } from "react-router-dom";
import Homenav from "../navs/homenav"; 

const Home = () => {
  return (
    <div>
      {/* Your navbar stays visible across child pages */}
      <Homenav />

  

      {/* Matched child route renders right here */}
      <section>
        <Outlet />
      </section>
    </div>
  );
};

export default Home;