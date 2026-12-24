import { BrowserRouter,Routes,Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";
function Layout(){return <><Navbar/><main className="container"><Routes><Route path="/" element={<Dashboard/>}/><Route path="/submit" element={<SubmitComplaint/>}/><Route path="/complaints" element={<Complaints/>}/><Route path="/complaints/:id" element={<ComplaintDetails/>}/><Route path="*" element={<div className="panel"><h2>Page not found</h2><a href="/">Return to dashboard</a></div>}/></Routes></main><footer className="footer"><span>CampusCare · Campus Facility Complaint Management</span><span>Developed by <b>[Your Name]</b> · Roll No. <b>[Your Roll Number]</b></span></footer></>}
export default function App(){return <BrowserRouter><Layout/></BrowserRouter>;}
