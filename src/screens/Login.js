import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Login() {
  const nav = useNavigate();
  const [pin, setPin] = useState("");
  const PIN_LENGTH = 4;

  function handleLogin() {
    if (pin.length === PIN_LENGTH) {
      // Logic for validation and navigation
      nav("/dashboard");
    } else {
      alert(`Please enter the exact ${PIN_LENGTH}-digit PIN.`);
    }
  }

  // Handles input changes, ensuring only digits are accepted
  function handlePinChange(e) {
    // Retain filtering to ensure only digits are stored in state
    const value = e.target.value.replace(/\D/g, ""); 
    setPin(value);
  }

  // Allows form submission with the Enter key
  function handleKeyDown(e) {
    if (e.key === "Enter" && pin.length === PIN_LENGTH) {
      handleLogin();
    }
  }

  const isPinComplete = pin.length === PIN_LENGTH;

  return (
    <div className="login-page">
      <div className="login-wrapper">
        <h1 className="login-title">Cluely Bank</h1>
        <p className="login-subtitle">Secure Access</p>

        <div className="login-card">
          <label className="pin-label" htmlFor="pin-input-field">
            Enter your {PIN_LENGTH}-digit PIN
          </label>
          <input
            id="pin-input-field" 
            className="pin-input"
            maxLength={PIN_LENGTH}
            value={pin}
            onChange={handlePinChange}
            onKeyDown={handleKeyDown}
            placeholder="••••"
            // Key change: Use "password" type to hide the input characters
            type="password" 
            inputMode="numeric" // Hint for mobile to bring up numeric keyboard
          />
          <button
            className="btn-primary"
            onClick={handleLogin}
            disabled={!isPinComplete}
          >
            Unlock Account
          </button>
        </div>
      </div>
    </div>
  );
}