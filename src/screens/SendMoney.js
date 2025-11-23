import { useState } from "react";

const RECENT_CONTACTS = [
  { id: 1, name: "Rahul Kumar", amount: "₹5,000", icon: "👤" },
  { id: 2, name: "Priya Singh", amount: "₹3,500", icon: "👤" },
  { id: 3, name: "Amit Patel", amount: "₹2,500", icon: "👤" },
];

export default function SendMoney() {
  const [activeTab, setActiveTab] = useState("transfer");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn}>←</button>
        <h2 style={styles.headerTitle}>Send Money</h2>
        <button style={styles.profileBtn}>👤</button>
      </div>

      {/* Tabs */}
      <div style={styles.tabsContainer}>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "transfer" ? styles.tabActive : styles.tabInactive),
          }}
          onClick={() => setActiveTab("transfer")}
        >
          Bank Transfer
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "qr" ? styles.tabActive : styles.tabInactive),
          }}
          onClick={() => setActiveTab("qr")}
        >
          Scan QR
        </button>
      </div>

      {/* Bank Transfer Tab */}
      {activeTab === "transfer" && (
        <div style={styles.content}>
          {/* Card */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Transfer Details</h3>

            <div style={styles.formGroup}>
              <label style={styles.label}>Account Number</label>
              <input
                style={styles.input}
                placeholder="Enter account number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>IFSC Code</label>
              <input
                style={styles.input}
                placeholder="Enter IFSC code"
                value={ifscCode}
                onChange={(e) => setIfscCode(e.target.value)}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Amount (₹)</label>
              <input
                style={styles.input}
                placeholder="Enter amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <button style={styles.sendBtn}>Send Money</button>
          </div>

          {/* Recent Transfers */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Recent Transfers</h3>
            <div style={styles.contactsList}>
              {RECENT_CONTACTS.map((contact) => (
                <button key={contact.id} style={styles.contactItem}>
                  <div style={styles.contactIconBox}>{contact.icon}</div>
                  <div style={styles.contactInfo}>
                    <p style={styles.contactName}>{contact.name}</p>
                    <p style={styles.contactAmount}>{contact.amount}</p>
                  </div>
                  <span style={styles.arrow}>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* QR Code Tab */}
      {activeTab === "qr" && (
        <div style={styles.content}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Scan QR Code</h3>
            <p style={styles.qrDescription}>
              Point your camera at the QR code to send money instantly
            </p>

            <div style={styles.qrCodeBox}>
              <div style={styles.qrPlaceholder}>📱</div>
              <p style={styles.qrText}>QR Code Scanner</p>
            </div>

            <button style={styles.cameraBtn}>
              📷 Open Camera
            </button>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div style={styles.bottomNav}>
        <button style={styles.navBtn}>
          <span>🏠</span>
          <span style={styles.navLabel}>Home</span>
        </button>
        <button style={styles.navBtn}>
          <span>↗️</span>
          <span style={styles.navLabel}>Send</span>
        </button>
        <button style={styles.navBtn}>
          <span>📊</span>
          <span style={styles.navLabel}>Stats</span>
        </button>
        <button style={styles.navBtn}>
          <span>⚙️</span>
          <span style={styles.navLabel}>Settings</span>
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef3ff, #dce8ff)",
    padding: "16px",
    paddingBottom: "100px",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px",
    marginTop: "8px",
  },
  backBtn: {
    background: "none",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    padding: "8px",
  },
  headerTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
  },
  profileBtn: {
    width: "36px",
    height: "36px",
    background: "#4a6fff",
    color: "white",
    border: "none",
    borderRadius: "50%",
    fontSize: "18px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  tabsContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    marginBottom: "20px",
  },
  tab: {
    padding: "12px 16px",
    border: "none",
    borderRadius: "12px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  tabActive: {
    background: "#4a6fff",
    color: "white",
  },
  tabInactive: {
    background: "white",
    color: "#999",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.06)",
  },
  content: {
    marginBottom: "20px",
  },
  card: {
    background: "white",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.06)",
    marginBottom: "20px",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
    marginBottom: "16px",
  },
  formGroup: {
    marginBottom: "16px",
  },
  label: {
    display: "block",
    fontSize: "12px",
    fontWeight: "500",
    color: "#666",
    marginBottom: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    fontSize: "14px",
    fontFamily: "inherit",
    transition: "all 0.3s",
    boxSizing: "border-box",
  },
  sendBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #4a6fff, #6aa8ff)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s",
    marginTop: "12px",
  },
  section: {
    marginBottom: "20px",
  },
  sectionTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
    marginBottom: "12px",
  },
  contactsList: {
    background: "white",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.06)",
  },
  contactItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px 16px",
    border: "none",
    borderBottom: "1px solid #f0f0f0",
    background: "none",
    cursor: "pointer",
    transition: "all 0.3s",
    width: "100%",
    textAlign: "left",
  },
  contactIconBox: {
    width: "44px",
    height: "44px",
    background: "linear-gradient(135deg, #4a6fff, #6aa8ff)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    flexShrink: 0,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
  },
  contactAmount: {
    fontSize: "12px",
    color: "#999",
    margin: "4px 0 0 0",
  },
  arrow: {
    fontSize: "18px",
    color: "#4a6fff",
    fontWeight: "bold",
  },
  qrDescription: {
    fontSize: "13px",
    color: "#666",
    margin: 0,
    marginBottom: "20px",
    lineHeight: "1.5",
  },
  qrCodeBox: {
    background: "#f5f5f5",
    border: "2px dashed #ddd",
    borderRadius: "14px",
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    marginBottom: "16px",
  },
  qrPlaceholder: {
    fontSize: "48px",
  },
  qrText: {
    fontSize: "14px",
    color: "#999",
    margin: 0,
  },
  cameraBtn: {
    width: "100%",
    padding: "14px",
    background: "#f5f5f5",
    color: "#4a6fff",
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  bottomNav: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    background: "white",
    borderTop: "1px solid #f0f0f0",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "8px",
    padding: "8px 16px",
    boxShadow: "0px -4px 12px rgba(0,0,0,0.06)",
  },
  navBtn: {
    background: "none",
    border: "none",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    cursor: "pointer",
    padding: "8px 0",
    fontSize: "20px",
  },
  navLabel: {
    fontSize: "10px",
    color: "#999",
    fontWeight: "500",
  },
};