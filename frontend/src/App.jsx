import {BrowserRouter, Routes, Route} from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "../src/pages/Register.jsx"
import Dashboard from "../src/pages/Dashboard.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Navbar from "./components/Navbar.jsx";
import CreateIssue from "./pages/CreateIssue.jsx";
import IssueList from "./components/IssueList.jsx";
import IssueDetails from "./components/IssueDetails.jsx";

function App(){
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route element={<ProtectedRoute />}>
          <Route path="/create" element={<CreateIssue/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/issues" element={<IssueList/>} />
          <Route path="/issues/:id" element={<IssueDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;