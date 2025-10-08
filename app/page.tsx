"use client";

import Link from "next/link";
import { useState } from "react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflowX: "hidden",
        background: "transparent",
      }}
    >
      <div
        style={{
          position: "fixed",
          top: "0",
          left: "0",
          right: "0",
          bottom: "0",
          background: "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)",
          zIndex: "-1",
        }}
      />

      <header
        style={{
          position: "fixed",
          top: "0",
          left: "0",
          right: "0",
          height: "60px",
          backgroundColor: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 20px",
          borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
          zIndex: "100",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              borderRadius: "6px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              width: "40px",
              height: "40px",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "2px",
                backgroundColor: "#64748b",
                transition: "all 0.3s ease",
                transform: isMenuOpen ? "rotate(45deg) translate(6px, 6px)" : "none",
              }}
            />
            <div
              style={{
                width: "20px",
                height: "2px",
                backgroundColor: "#64748b",
                transition: "all 0.3s ease",
                opacity: isMenuOpen ? 0 : 1,
              }}
            />
            <div
              style={{
                width: "20px",
                height: "2px",
                backgroundColor: "#64748b",
                transition: "all 0.3s ease",
                transform: isMenuOpen ? "rotate(-45deg) translate(6px, -6px)" : "none",
              }}
            />
          </button>
          
          <div 
            style={{ 
              fontSize: "18px", 
              fontWeight: "600", 
              color: "#1e293b" 
            }}
          >
            Test Page
          </div>
        </div>
        
        <div style={{ width: "40px" }}></div>
      </header>

      <div
        style={{
          position: "fixed",
          top: "60px",
          left: "0",
          width: "200px",
          height: "calc(100vh - 60px)",
          backgroundColor: "white",
          boxShadow: "5px 0 15px rgba(0,0,0,0.1)",
          transform: isMenuOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease",
          zIndex: "90",
          padding: "20px 12px",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1e293b", marginBottom: "12px" }}>
          Menu
        </h3>
        
        <Link 
          href="/dashboard" 
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            color: "#64748b",
            textDecoration: "none",
            transition: "all 0.2s ease",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#f1f5f9";
            e.target.style.color = "#1e293b";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "#64748b";
          }}
        >
          Dashboard
        </Link>
        
        <Link 
          href="/collect-money" 
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            color: "#64748b",
            textDecoration: "none",
            transition: "all 0.2s ease",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#f1f5f9";
            e.target.style.color = "#1e293b";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "#64748b";
          }}
        >
          Collect Money
        </Link>
        
        <Link 
          href="/send-money" 
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            color: "#64748b",
            textDecoration: "none",
            transition: "all 0.2s ease",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#f1f5f9";
            e.target.style.color = "#1e293b";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "#64748b";
          }}
        >
          Send Money
        </Link>
        
        <Link 
          href="/transactions" 
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            color: "#64748b",
            textDecoration: "none",
            transition: "all 0.2s ease",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#f1f5f9";
            e.target.style.color = "#1e293b";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "#64748b";
          }}
        >
          Transactions
        </Link>
        
        <Link 
          href="/settings" 
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            color: "#64748b",
            textDecoration: "none",
            transition: "all 0.2s ease",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#f1f5f9";
            e.target.style.color = "#1e293b";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "#64748b";
          }}
        >
          Settings
        </Link>
      </div>

      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          style={{
            position: "fixed",
            top: "60px",
            left: "0",
            width: "100%",
            height: "calc(100vh - 60px)",
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: "80",
          }}
        />
      )}

      <main
        style={{
          flex: "1",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: "24px",
          padding: "20px",
          paddingTop: "80px",
          background: "transparent",
        }}
      >
        <h1 style={{ 
          fontSize: "28px", 
          fontWeight: "bold", 
          color: "#1e293b", 
          textAlign: "center",
          marginBottom: "16px",
          marginTop: "20px",
        }}>
          Viko Pay Next.js Integration Example
        </h1>

        <div style={{ 
          display: "flex", 
          flexDirection: "column", 
          gap: "16px", 
          width: "100%", 
          maxWidth: "300px" 
        }}>
          <Link href="/collect-money" style={{ textDecoration: "none", width: "100%" }}>
            <button
              style={{
                padding: "14px 24px",
                fontSize: "16px",
                fontWeight: "600",
                borderRadius: "12px",
                border: "none",
                backgroundColor: "#2563eb",
                color: "white",
                cursor: "pointer",
                width: "100%",
                transition: "all 0.2s ease",
                boxShadow: "0 4px 6px rgba(37, 99, 235, 0.2)",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#1d4ed8";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 8px rgba(37, 99, 235, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#2563eb";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 6px rgba(37, 99, 235, 0.2)";
              }}
            >
              Collect Money
            </button>
          </Link>

          <Link href="/send-money" style={{ textDecoration: "none", width: "100%" }}>
            <button
              style={{
                padding: "14px 24px",
                fontSize: "16px",
                fontWeight: "600",
                borderRadius: "12px",
                border: "none",
                backgroundColor: "#10b981",
                color: "white",
                cursor: "pointer",
                width: "100%",
                transition: "all 0.2s ease",
                boxShadow: "0 4px 6px rgba(16, 185, 129, 0.2)",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#059669";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 8px rgba(16, 185, 129, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#10b981";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 6px rgba(16, 185, 129, 0.2)";
              }}
            >
              Send Money
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}
