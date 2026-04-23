"use client";

import { useState } from "react";

export default function Home() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState<
    { title: string; amount: number }[]
  >([]);

  const addExpense = () => {
    if (!title || !amount) return;

    setExpenses([
      ...expenses,
      { title, amount: Number(amount) },
    ]);

    setTitle("");
    setAmount("");
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>💰 Expense Tracker</h1>

      <input
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={addExpense} style={{ padding: "10px" }}>
        Add
      </button>

      <div style={{ marginTop: "20px" }}>
        {expenses.map((e, i) => (
          <div
            key={i}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginTop: "10px",
            }}
          >
            {e.title} - Rs {e.amount}
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "20px" }}>
        Total: Rs {total}
      </h2>
    </div>
  );
}