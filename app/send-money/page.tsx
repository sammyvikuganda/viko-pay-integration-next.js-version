"use client";

import { useState } from "react";

export default function SendPage() {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState(0);
  const [message, setMessage] = useState("");

  async function handleSend() {
    setMessage("Processing...");
    try {
      const res = await fetch("/api/send", {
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
    <div style={{ padding: "30px" }}>
      <h2>Send Money</h2>

      <input
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ display: "block", margin: "10px 0" }}
      />

      <input
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))} // ✅ FIXED
        style={{ display: "block", margin: "10px 0" }}
      />

      <button onClick={handleSend}>Send Money</button>
      <pre>{message}</pre>
    </div>
  );
}
