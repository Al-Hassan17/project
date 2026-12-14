import {BrowserRouter , Routes, Route} from "react-router-dom";
import Sidebar from "./component/sidebar";
import Home from "./component/home";
import Parentportal from "./component/parentportal";
import Collections from "./component/collections";
import Students from "./component/students";
import History from "./data/history";
import Leaks from "./data/leaks";
import Members from "./data/members";
import Uniform from "./data/uniform";
import Books from "./data/books";
import Calender from "./data/calender";
import Timeperiod from "./data/timeperiod";
import Teachers from "./data/teachers";
import Classes from "./data/classes";
import Grading from "./data/grading";
import Timetables from "./data/timetables";

const App = () => {
  return (
    <BrowserRouter>
    <div className="bg-black">
      <Sidebar />
   
        <main className="px-6 pt-20 pb-10">
        <Routes>
          <Route path="/" element={<Home />} >
            <Route path="history" element={<History />} />
            <Route path="leaks" element={<Leaks />} />
            <Route path="members" element={<Members />} />
            <Route path="uniform" element={<Uniform />} />
          </Route>
          <Route path="/parentportal" element={<Parentportal />} />
          <Route path="/collections" element={<Collections />} >
              <Route path="books" element={<Books />} />
            <Route path="calender" element={<Calender />} />
            <Route path="timeperiod" element={<Timeperiod />} />
          </Route>
          <Route path="/students" element={<Students />} >
            <Route path="teachers" element={<Teachers />} />
            <Route path="classes" element={<Classes />} />
            <Route path="grading" element={<Grading />} />
            <Route path="timetables" element={<Timetables />} />
          </Route>
        </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
export default App;