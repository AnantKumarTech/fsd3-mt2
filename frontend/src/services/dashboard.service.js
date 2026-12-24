import { request } from "./complaint.service";

export const getDashboard = () => request("/dashboard");
