import { useState } from "react";

const MOCK_ACCOUNT = { id: "acc_001", name: "Primary Savings", balance: 12500.75 };

const MOCK_DATA = {
  expenses: 4250.50,
  savings: 8250.25,
  history: [
    { month: "Jan", value: 35 },
    { month: "Feb", value: 52 },
    { month: "Mar", value: 48 },
    { month: "Apr", value: 61 },
    { month: "May", value: 55 },
  ],
  categories: [
    { name: "Dining", amount: 1250.75, icon: "🍽️", color: "#FF6B6B" },
    { name: "Investment", amount: 5000.00, icon: "📈", color: "#4A6FFF" },
    { name: "Travel", amount: 3500.00, icon: "✈️", color: "#FFB84D" },
  ],
};

export default function Balance() {
  const [timeframe, setTimeframe] = useState("Monthly");
  const [goBack] = useState(false);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn}>←</button>
        <h2 style={styles.headerTitle}>Balance</h2>
        <button style={styles.profileBtn}>👤</button>
      </div>

      {/* Main Balance Card */}
      <div style={styles.balanceCard}>
        <p style={styles.cardLabel}>Account Balance</p>
        <div style={styles.balanceRow}>
          <div>
            <h1 style={styles.balanceAmount}>₹{MOCK_ACCOUNT.balance.toLocaleString()}</h1>
            <p style={styles.accountName}>{MOCK_ACCOUNT.name}</p>
          </div>
          <div style={styles.actionButtons}>
            <button style={styles.actionBtn}>
              <span>Expenses</span>
            </button>
            <button style={styles.actionBtn}>
              <span>Savings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <p style={styles.statLabel}>Expenses</p>
          <h3 style={styles.statAmount}>₹{MOCK_DATA.expenses.toLocaleString()}</h3>
          <p style={styles.statDate}>This month</p>
        </div>
        <div style={styles.statCard}>
          <p style={styles.statLabel}>Savings</p>
          <h3 style={styles.statAmount}>₹{MOCK_DATA.savings.toLocaleString()}</h3>
          <p style={styles.statDate}>This month</p>
        </div>
      </div>

      {/* Chart Section */}
      <div style={styles.chartSection}>
        <div style={styles.chartHeader}>
          <h3 style={styles.chartTitle}>History</h3>
          <button style={styles.timeframeBtn}>{timeframe} ▼</button>
        </div>
        
        <div style={styles.chart}>
          <div style={styles.chartContainer}>
            {MOCK_DATA.history.map((data, idx) => (
              <div key={idx} style={styles.chartBar}>
                <div
                  style={{
                    ...styles.bar,
                    height: `${(data.value / 70) * 100}px`,
                  }}
                ></div>
                <p style={styles.chartLabel}>{data.month}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={styles.categoriesSection}>
        <div style={styles.sectionHeader}>
          <h3 style={styles.sectionTitle}>Spending by Category</h3>
          <a href="#" style={styles.seeAll}>See all</a>
        </div>

        <div style={styles.categoriesList}>
          {MOCK_DATA.categories.map((cat, idx) => (
            <div key={idx} style={styles.categoryItem}>
              <div style={styles.categoryLeft}>
                <div style={{...styles.categoryIcon, background: cat.color}}>
                  {cat.icon}
                </div>
                <div>
                  <p style={styles.categoryName}>{cat.name}</p>
                  <p style={styles.categoryPercent}>28% of total</p>
                </div>
              </div>
              <p style={styles.categoryAmount}>₹{cat.amount.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div style={styles.bottomNav}>
        <button style={styles.navBtn}>
          <span>🏠</span>
          <span style={styles.navLabel}>Home</span>
        </button>
        <button style={styles.navBtn}>
          <span>💳</span>
          <span style={styles.navLabel}>Cards</span>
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
  balanceCard: {
    background: "linear-gradient(135deg, #4a6fff, #6aa8ff)",
    borderRadius: "20px",
    padding: "24px",
    color: "white",
    boxShadow: "0px 8px 24px rgba(74, 111, 255, 0.15)",
    marginBottom: "20px",
  },
  cardLabel: {
    fontSize: "13px",
    fontWeight: "500",
    opacity: 0.9,
    margin: 0,
    marginBottom: "8px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  balanceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  balanceAmount: {
    fontSize: "40px",
    fontWeight: "700",
    margin: 0,
  },
  accountName: {
    fontSize: "13px",
    opacity: 0.9,
    margin: "4px 0 0 0",
  },
  actionButtons: {
    display: "flex",
    gap: "8px",
  },
  actionBtn: {
    background: "rgba(255, 255, 255, 0.2)",
    color: "white",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "8px",
    padding: "8px 12px",
    fontSize: "12px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    marginBottom: "20px",
  },
  statCard: {
    background: "white",
    borderRadius: "16px",
    padding: "16px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.06)",
  },
  statLabel: {
    fontSize: "12px",
    color: "#999",
    fontWeight: "500",
    margin: 0,
    marginBottom: "4px",
  },
  statAmount: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1a202c",
    margin: 0,
    marginBottom: "4px",
  },
  statDate: {
    fontSize: "11px",
    color: "#bbb",
    margin: 0,
  },
  chartSection: {
    background: "white",
    borderRadius: "16px",
    padding: "16px",
    marginBottom: "20px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.06)",
  },
  chartHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  chartTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
  },
  timeframeBtn: {
    background: "#f5f5f5",
    border: "none",
    borderRadius: "8px",
    padding: "6px 10px",
    fontSize: "12px",
    fontWeight: "500",
    color: "#666",
    cursor: "pointer",
  },
  chart: {
    padding: "16px 0",
  },
  chartContainer: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: "120px",
    gap: "8px",
  },
  chartBar: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    flex: 1,
  },
  bar: {
    width: "100%",
    background: "linear-gradient(180deg, #4a6fff, #6aa8ff)",
    borderRadius: "8px 8px 0 0",
    transition: "all 0.3s",
    minHeight: "20px",
  },
  chartLabel: {
    fontSize: "11px",
    color: "#999",
    marginTop: "8px",
    margin: 0,
  },
  categoriesSection: {
    marginBottom: "20px",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  sectionTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
  },
  seeAll: {
    fontSize: "12px",
    color: "#4a6fff",
    fontWeight: "500",
    textDecoration: "none",
  },
  categoriesList: {
    background: "white",
    borderRadius: "16px",
    padding: "12px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.06)",
  },
  categoryItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    borderBottom: "1px solid #f0f0f0",
  },
  categoryLeft: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  categoryIcon: {
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
  },
  categoryName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1a202c",
    margin: 0,
  },
  categoryPercent: {
    fontSize: "12px",
    color: "#999",
    margin: "4px 0 0 0",
  },
  categoryAmount: {
    fontSize: "14px",
    fontWeight: "700",
    color: "#1a202c",
    margin: 0,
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