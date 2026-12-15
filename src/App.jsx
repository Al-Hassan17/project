import {BrowserRouter , Routes, Route} from "react-router-dom";
import Landing from "./data/landing";
import Navbar from "./component/navbar";
import Home from "./component/home";
import Parentportal from "./component/parentportal";
import Students from "./component/students";
import History from "../src/data/history";
import Leaks from "../src/data/leaks";
import Members from "../src/data/members";
import Classes from "../src/data/classes";
import Grading from "../src/data/grading";
import Calendar from "./data/calender";
import Timetables from "./data/timetables";
import Timeperiod from "./data/timeperiod";
import SignIn from "./component/signin";



const App = () => {
  return (
    <BrowserRouter>
    <div className="bg-black">
      <Navbar />
   
        <main  className="px-6 py-8">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="signin" element={<SignIn />} />
          <Route path="/home" element={<Home />}>
            <Route path="history" element={<History />} />
            <Route path="leaks" element={<Leaks />}  />
            <Route path="members" element={<Members />}   />
          
            </Route>
          <Route path="/parentportal" element={<Parentportal />} />
          <Route path="/students" element={<Students />} >
            <Route path="classes" element={<Classes />} />
            <Route path="grading" element={<Grading />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="timetables" element={<Timetables />} />
            <Route path="timeperiods" element={<Timeperiod />} />
          </Route>
      
          
        </Routes>
        </main>
        
      </div>
    </BrowserRouter>
  );
}
export default App;