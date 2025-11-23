import { useState } from "react";
import { useNavigate } from "react-router-dom";

// --- Mock data ---
const MOCK_ACCOUNT = { id: "acc_001", name: "Smith", balance: 8482.00 };
const MOCK_TRANSACTIONS = [
  { id: "t1", date: "Today", desc: "Shopping", amount: -35.70, icon: "🛒" },
  { id: "t2", date: "Yesterday", desc: "WiFi Bill", amount: -43.87, icon: "📶" },
];

// --- Main Dashboard ---
export default function Dashboard() {
  const [listening, setListening] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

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

      if (command.includes("balance") || command.includes("check balance")) {
        navigate("/balance");
      } else if (command.includes("send") || command.includes("send money")) {
        navigate("/send");
      } else if (command.includes("home") || command.includes("dashboard")) {
        navigate("/dashboard");
      } else {
        alert("Command not recognized. Try: 'check balance', 'send money', or 'home'");
      }
    };

    recognition.onend = () => setListening(false);
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h2 style={styles.headerTitle}>Your bank book</h2>
        <div style={styles.profileMenuWrapper}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            style={styles.profileBtn}
          >
            👤
          </button>
          {showMenu && (
            <div style={styles.menu}>
              <p style={styles.menuItem}>Account Settings</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Balance Card */}
      <div style={styles.balanceCard}>
        <div style={styles.cardDecor1}></div>
        <div style={styles.cardDecor2}></div>

        <p style={styles.balanceLabel}>Available balance</p>
        <h1 style={styles.mainBalance}>₹ {MOCK_ACCOUNT.balance.toLocaleString()}</h1>
        <p style={styles.accountName}>{MOCK_ACCOUNT.name}</p>

        <div style={styles.cardBottom}>
          <div style={styles.cardChips}>
            <div style={styles.chip1}></div>
            <div style={styles.chip2}></div>
          </div>
          <span style={styles.cardNumber}>3945</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={styles.actionGrid}>
        <button
          onClick={startListening}
          style={{ ...styles.voiceBtn, ...(listening ? styles.voiceBtnListening : {}) }}
        >
          <span style={styles.voiceIcon}>🎤</span>
          <span>{listening ? "Listening..." : "Voice Command"}</span>
        </button>
        <button style={styles.qrBtn}>
          📠
        </button>
      </div>

      {/* Quick Actions */}
      <div style={styles.quickActions}>
        <button style={styles.quickActionBtn} onClick={() => navigate("/send")}>
          <span style={styles.quickActionIcon}>↗️</span>
          <span style={styles.quickActionText}>Transfer</span>
        </button>
        <button style={styles.quickActionBtn}>
          <span style={styles.quickActionIcon}>📠</span>
          <span style={styles.quickActionText}>Scan QR</span>
        </button>
        <button style={styles.quickActionBtn}>
          <span style={styles.quickActionIcon}>➕</span>
          <span style={styles.quickActionText}>Add Card</span>
        </button>
      </div>

      {/* Transactions Section */}
      <div style={styles.txSection}>
        <div style={styles.txHeader}>
          <h3 style={styles.txTitle}>Transactions</h3>
          <button
            onClick={() => navigate("/transactions")}
            style={{ ...styles.seeAllLink, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            See all
          </button>
        </div>

        <div style={styles.txList}>
          {MOCK_TRANSACTIONS.map((tx) => (
            <div key={tx.id} style={styles.txItem}>
              <div style={styles.txLeft}>
                <div style={styles.txIcon}>{tx.icon}</div>
                <div>
                  <p style={styles.txDesc}>{tx.desc}</p>
                  <p style={styles.txDate}>{tx.date}</p>
                </div>
              </div>
              <span style={{ ...styles.txAmount, ...(tx.amount < 0 ? styles.txNeg : styles.txPos) }}>
                {tx.amount < 0 ? "-" : "+"}₹{Math.abs(tx.amount).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef3ff, #dce8ff)",
    padding: "16px",
    paddingBottom: "80px",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "32px",
    marginTop: "8px",
  },
  headerTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
  },
  profileMenuWrapper: {
    position: "relative",
  },
  profileBtn: {
    width: "40px",
    height: "40px",
    background: "#4a6fff",
    color: "white",
    border: "none",
    borderRadius: "50%",
    fontSize: "20px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    transition: "background-color 0.3s",
  },
  menu: {
    position: "absolute",
    right: 0,
    marginTop: "8px",
    width: "192px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0px 8px 20px rgba(0,0,0,0.1)",
    padding: "16px",
    zIndex: 10,
  },
  menuItem: {
    fontSize: "14px",
    color: "#666",
    margin: 0,
  },
  balanceCard: {
    background: "linear-gradient(135deg, #4a6fff, #6aa8ff)",
    borderRadius: "20px",
    padding: "24px",
    color: "white",
    boxShadow: "0px 8px 20px rgba(0,0,0,0.09)",
    marginBottom: "24px",
    position: "relative",
    overflow: "hidden",
  },
  cardDecor1: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "128px",
    height: "128px",
    background: "rgba(255, 255, 255, 0.1)",
    borderRadius: "50%",
    marginRight: "-64px",
    marginTop: "-64px",
  },
  cardDecor2: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "96px",
    height: "96px",
    background: "rgba(255, 255, 255, 0.1)",
    borderRadius: "50%",
    marginLeft: "-48px",
    marginBottom: "-48px",
  },
  balanceLabel: {
    fontSize: "14px",
    fontWeight: "500",
    opacity: 0.9,
    margin: 0,
    marginBottom: "8px",
  },
  mainBalance: {
    fontSize: "36px",
    fontWeight: "700",
    margin: "4px 0",
  },
  accountName: {
    fontSize: "14px",
    fontWeight: "600",
    opacity: 0.9,
    margin: 0,
  },
  cardBottom: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "32px",
  },
  cardChips: {
    display: "flex",
    gap: "8px",
  },
  chip1: {
    width: "32px",
    height: "20px",
    background: "rgba(255, 255, 255, 0.3)",
    borderRadius: "4px",
  },
  chip2: {
    width: "32px",
    height: "20px",
    background: "rgba(255, 255, 255, 0.2)",
    borderRadius: "4px",
  },
  cardNumber: {
    fontSize: "12px",
    fontFamily: "monospace",
    opacity: 0.75,
  },
  actionGrid: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: "12px",
    marginBottom: "24px",
  },
  voiceBtn: {
    background: "#4a6fff",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "14px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    transition: "all 0.3s",
  },
  voiceBtnListening: {
    background: "#3b5acc",
    boxShadow: "0 0 0 3px rgba(74, 111, 255, 0.2)",
  },
  voiceIcon: {
    fontSize: "20px",
    display: "inline-block",
  },
  qrBtn: {
    background: "white",
    color: "#666",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "14px 16px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  quickActions: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    marginBottom: "24px",
  },
  quickActionBtn: {
    background: "white",
    border: "1px solid #e0e0e0",
    borderRadius: "12px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    transition: "all 0.3s",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.06)",
  },
  quickActionIcon: {
    fontSize: "24px",
  },
  quickActionText: {
    fontSize: "12px",
    fontWeight: "500",
    color: "#333",
  },
  txSection: {
    marginBottom: "24px",
  },
  txHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "16px",
  },
  txTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
  },
  seeAllLink: {
    fontSize: "14px",
    color: "#4a6fff",
    fontWeight: "500",
    textDecoration: "none",
    transition: "color 0.3s",
  },
  txList: {
    background: "white",
    borderRadius: "18px",
    padding: "15px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.06)",
  },
  txItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 5px",
    borderBottom: "1px solid #eee",
  },
  txLeft: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  txIcon: {
    fontSize: "24px",
    width: "48px",
    height: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f5f5f5",
    borderRadius: "50%",
  },
  txDesc: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#1a202c",
    margin: 0,
  },
  txDate: {
    fontSize: "12px",
    color: "#999",
    margin: "4px 0 0 0",
  },
  txAmount: {
    fontWeight: "600",
    fontSize: "14px",
  },
  txPos: {
    color: "#10b981",
  },
  txNeg: {
    color: "#ef4444",
  },
};