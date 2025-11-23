import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Screens
import Splash from "./screens/Splash";
import Login from "./screens/Login";
import Dashboard from "./screens/Dashboard";
import Balance from "./screens/Balance";
import Transactions from "./screens/Transactions";
import SendMoney from "./screens/SendMoney";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/balance" element={<Balance />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/send" element={<SendMoney />} />
      </Routes>
    </Router>
  );
}
