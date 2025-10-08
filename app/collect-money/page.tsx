"use client";

import { useState } from "react";

export default function CollectPage() {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState<number | undefined>(undefined);
  const [message, setMessage] = useState("");

  async function handleCollect() {
    if (amount === undefined) {
      setMessage("Please enter an amount.");
      return;
    }

    setMessage("Processing...");
    try {
      const res = await fetch("/api/collect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: phone, amount }),
      });

      const data = await res.json();
      setMessage(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setMessage("Error: " + err.message);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        boxSizing: "border-box",
        background:
          "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), " +
          "radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%), " +
          "radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>
        Collect Money
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label htmlFor="phone" style={{ fontWeight: 500 }}>
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+256751936911"
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
        <label htmlFor="amount" style={{ fontWeight: 500 }}>
          Amount
        </label>
        <input
          id="amount"
          type="number"
          value={amount === undefined ? "" : amount}
          onChange={(e) =>
            setAmount(e.target.value === "" ? undefined : Number(e.target.value))
          }
          placeholder="Enter amount"
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />
      </div>

      <button
        onClick={handleCollect}
        style={{
          marginTop: "20px",
          padding: "12px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#2563eb",
          color: "white",
          fontSize: "16px",
          fontWeight: 500,
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1e40af")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
      >
        Request Money
      </button>

      {message && (
        <pre
          style={{
            marginTop: "16px",
            padding: "10px",
            backgroundColor: "rgba(255,255,255,0.8)",
            borderRadius: "6px",
            overflowX: "auto",
            whiteSpace: "pre-wrap",
          }}
        >
          {message}
        </pre>
      )}
    </div>
  );
}
