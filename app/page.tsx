
"use client";

import { useState } from "react";

export default function Home() {
  const [market, setMarket] = useState("XAUUSD");

  const markets = ["XAUUSD", "BTCUSD", "EURUSD"];

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080D18",
      color: "#F5F7FA",
      padding: "22px",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2 style={{ color: "#E9B949" }}>
          MaYuRa AI Trading
        </h2>
        <span style={{ color: "#36D399" }}>
          ● Dashboard
        </span>
      </header>

      <h1 style={{ marginTop: 35 }}>
        Trading Dashboard
      </h1>
      <p style={{ color: "#8995A8" }}>
        AI Powered Market Analysis
      </p>

      <section style={{
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        marginTop: 25
      }}>
        {markets.map(item => (
          <button
            key={item}
            onClick={() => setMarket(item)}
            style={{
              padding: "12px 20px",
              borderRadius: 8,
              border: "1px solid #D5AA42",
              background: market === item
                ? "#D5AA42" : "#111B2B",
              color: market === item
                ? "#080D18" : "white",
              fontWeight: "bold"
            }}
          >
            {item}
          </button>
        ))}
      </section>

      <section style={{
        background: "#111B2B",
        border: "1px solid #263449",
        borderRadius: 14,
        padding: 20,
        marginTop: 25
      }}>
        <p style={{ color: "#A7B2C3" }}>
          Selected Market
        </p>
        <h1 style={{ color: "#E9B949" }}>
          {market}
        </h1>
        <p>AI Market Analysis</p>
        <p style={{ color: "#8995A8" }}>
          Waiting for live market data...
        </p>
      </section>

      <section style={{
        background: "#111B2B",
        borderRadius: 14,
        padding: 20,
        marginTop: 20
      }}>
        <h2>AI Trading Signal</h2>
        <h3 style={{ color: "#E9B949" }}>
          Market Analysis Pending
        </h3>
        <p style={{ color: "#8995A8" }}>
          Connect a market data API to generate
          real trading analysis.
        </p>
      </section>

      <section style={{
        background: "#111B2B",
        borderRadius: 14,
        padding: 20,
        marginTop: 20
      }}>
        <h2>Risk Management</h2>
        <p>Entry Price: --</p>
        <p>Stop Loss: --</p>
        <p>Take Profit: --</p>
        <p>Lot Size: --</p>
      </section>

      <footer style={{
        textAlign: "center",
        color: "#8995A8",
        marginTop: 40
      }}>
        MaYuRa AI Trading © 2026
      </footer>
    </main>
  );
}
