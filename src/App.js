import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./App.css";

// --- Mock data ---
const MOCK_ACCOUNT = { id: "acc_001", name: "Primary Savings", balance: 12500.75 };
const MOCK_TRANSACTIONS = [
  { id: "t1", date: "2025-11-22", desc: "Grocery Store", amount: -850.5, icon: "🛒" },
  { id: "t2", date: "2025-11-20", desc: "Salary Credit", amount: 45000, icon: "💼" },
  { id: "t3", date: "2025-11-18", desc: "Electricity Bill", amount: -2400, icon: "⚡" },
];

// ---------- Components ----------
function Header({ title, back }) {
  const nav = useNavigate();
  return (
    <div className="header">
      {back && (
        <button className="back-btn" onClick={() => nav(-1)}>
          ←
        </button>
      )}
      <span className="header-title">{title}</span>
    </div>
  );
}

function Splash() {
  const nav = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => nav("/login"), 900);
    return () => clearTimeout(t);
  }, [nav]);

  return (
    <div className="splash-screen">
      <h1 className="splash-title">Cluely Bank</h1>
      <p className="splash-sub">Your money. Reimagined.</p>
    </div>
  );
}

function Login() {
  const nav = useNavigate();
  const [pin, setPin] = useState("");

  function login() {
    if (pin.length === 4) nav("/dashboard");
    else alert("Enter 4-digit PIN");
  }

  return (
    <div className="page">
      <Header title="Welcome" />
      <div className="login-card">
        <h2>Secure Login</h2>
        <input
          className="pin-input"
          maxLength={4}
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="Enter 4-digit PIN"
        />
        <button className="btn-primary" onClick={login}>Login</button>
      </div>
    </div>
  );
}

function Dashboard() {
  const nav = useNavigate();
  const [listening, setListening] = useState(false);

  function startListening() {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Your browser does not support speech recognition");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.start();
    setListening(true);

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase();
      console.log("Heard:", command);

      if (command.includes("balance")) {
        nav("/balance");
      } else if (command.includes("transaction")) {
        nav("/transactions");
      } else {
        alert("Command not recognized");
      }
    };

    recognition.onend = () => {
      setListening(false);
    };
  }

  return (
    <div className="page">
      <Header title="Dashboard" />

      <div className="balance-card">
        <p className="label-small">Available Balance</p>
        <h1 className="main-balance">₹{MOCK_ACCOUNT.balance}</h1>
        <p className="acc-name">{MOCK_ACCOUNT.name}</p>
      </div>

      <div className="action-row">
        <button className="action-btn" onClick={() => nav("/balance")}>
          📊 Balance
        </button>
        <button className="action-btn" onClick={() => nav("/transactions")}>
          📜 Transactions
        </button>
      </div>

      <button className="mic-btn" onClick={startListening}>
        🎤 {listening ? "Listening..." : "Voice Command"}
      </button>

      <h3 className="section-title">Recent Activity</h3>

      <div className="tx-list">
        {MOCK_TRANSACTIONS.map((tx) => (
          <div className="tx-item" key={tx.id}>
            <div className="tx-left">
              <div className="tx-icon">{tx.icon}</div>
              <div>
                <div className="tx-desc">{tx.desc}</div>
                <div className="tx-date">{tx.date}</div>
              </div>
            </div>

            <div className={tx.amount < 0 ? "tx-neg" : "tx-pos"}>
              {tx.amount < 0 ? "-" : "+"}₹{Math.abs(tx.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Balance() {
  return (
    <div className="page">
      <Header title="Balance" back />

      <div className="balance-card big-card">
        <p className="label-small">Account</p>
        <h2>{MOCK_ACCOUNT.name}</h2>
        <h1 className="main-balance">₹{MOCK_ACCOUNT.balance}</h1>
      </div>
    </div>
  );
}

function Transactions() {
  return (
    <div className="page">
      <Header title="Transactions" back />
      <div className="tx-list">
        {MOCK_TRANSACTIONS.map((tx) => (
          <div className="tx-item" key={tx.id}>
            <div className="tx-left">
              <div className="tx-icon">{tx.icon}</div>
              <div>
                <div className="tx-desc">{tx.desc}</div>
                <div className="tx-date">{tx.date}</div>
              </div>
            </div>

            <div className={tx.amount < 0 ? "tx-neg" : "tx-pos"}>
              {tx.amount < 0 ? "-" : "+"}₹{Math.abs(tx.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/balance" element={<Balance />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </Router>
  );
}
