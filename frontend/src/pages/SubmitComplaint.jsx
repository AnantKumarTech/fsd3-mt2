import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm";
import { createComplaint } from "../services/complaint.service";
export default function SubmitComplaint(){const [busy,setBusy]=useState(false),[message,setMessage]=useState("");const navigate=useNavigate();async function submit(data){setBusy(true);setMessage("");try{const result=await createComplaint(data);navigate(`/complaints/${result.data._id}`,{state:{notice:"Your complaint has been submitted."}});return true;}catch(e){setMessage(e.message);return false;}finally{setBusy(false);}}return <><div className="page-heading"><p className="eyebrow">WE’RE HERE TO HELP</p><h1>Raise a complaint</h1><p>Tell us what needs attention. Your report will be sent to the campus support team.</p></div>{message&&<p className="alert error">{message}</p>}<ComplaintForm onSubmit={submit} busy={busy}/></>;}
