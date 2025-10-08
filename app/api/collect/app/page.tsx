"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Viko Pay Dashboard</h1>
      <button onClick={() => router.push("/collect")} style={{ display: "block", margin: "10px 0" }}>
        Collect Money
      </button>
      <button onClick={() => router.push("/send")} style={{ display: "block", margin: "10px 0" }}>
        Send Money
      </button>
    </div>
  );
}
