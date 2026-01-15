import React, { useState } from "react";

const dummySubscriptions = [
  { name: "Netflix", price: 12.99, renewal: "2026-02-15", usage: "Low" },
  { name: "Spotify", price: 9.99, renewal: "2026-01-25", usage: "High" },
  { name: "Adobe CC", price: 59.99, renewal: "2026-02-01", usage: "Medium" },
];

export default function SubscriptionDashboard() {
  const [subs, setSubs] = useState(dummySubscriptions);
  const [newSub, setNewSub] = useState({ name: "", price: "", renewal: "" });

  const addSubscription = () => {
    if (!newSub.name || !newSub.price || !newSub.renewal) return;
    setSubs([...subs, { ...newSub, usage: "Unknown" }]);
    setNewSub({ name: "", price: "", renewal: "" });
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20 }}>
      <h1>Subscription Manager</h1>
      <h2>Ваши подписки</h2>
      <ul>
        {subs.map((sub, i) => (
          <li key={i} style={{ marginBottom: 10 }}>
            <strong>{sub.name}</strong> — ${sub.price}/мес — Продление: {sub.renewal} — Использование: {sub.usage}
          </li>
        ))}
      </ul>
      <h2>Добавить подписку</h2>
      <input
        placeholder="Название"
        value={newSub.name}
        onChange={(e) => setNewSub({ ...newSub, name: e.target.value })}
        style={{ marginRight: 8 }}
      />
      <input
        placeholder="Цена"
        type="number"
        value={newSub.price}
        onChange={(e) => setNewSub({ ...newSub, price: e.target.value })}
        style={{ marginRight: 8 }}
      />
      <input
        placeholder="Дата продления"
        type="date"
        value={newSub.renewal}
        onChange={(e) => setNewSub({ ...newSub, renewal: e.target.value })}
        style={{ marginRight: 8 }}
      />
      <button onClick={addSubscription}>Добавить</button>
    </div>
  );
}