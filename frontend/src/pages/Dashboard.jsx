import React, { useEffect, useState } from "react";
import api from "../api";
import SweetCard from "../components/SweetCard";

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const fetchAll = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("name", query);
    if (category) params.set("category", category);
    const res = await api.get(`/sweets/search?${params.toString()}`);
    setSweets(res.data);
  };

  const handlePurchase = async (sweet) => {
    try {
      await api.post(`/inventory/${sweet.id}/purchase`);
      setSweets((prev) => prev.map((s) => (s.id === sweet.id ? { ...s, quantity: s.quantity - 1 } : s)));
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  return (
    <div>
      <h2>Sweets</h2>
      <form className="search" onSubmit={handleSearch}>
        <input placeholder="Search name..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
        <button type="submit">Search</button>
        <button type="button" onClick={fetchAll}>Reset</button>
      </form>

      <div className="grid">
        {sweets.map((s) => (
          <SweetCard key={s.id} sweet={s} onPurchase={handlePurchase} />
        ))}
      </div>
    </div>
  );
}
