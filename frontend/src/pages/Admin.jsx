import React, { useEffect, useState } from "react";
import api from "../api";
import SweetCard from "../components/SweetCard";

export default function Admin() {
  const [sweets, setSweets] = useState([]);
  const [form, setForm] = useState({ name: "", category: "", price: 0, quantity: 0 });

  const fetchAll = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/sweets", form);
      setSweets((s) => [...s, res.data]);
      setForm({ name: "", category: "", price: 0, quantity: 0 });
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this sweet?")) return;
    await api.delete(`/sweets/${id}`);
    setSweets((s) => s.filter((x) => x.id !== id));
  };

  const handleUpdate = async (id) => {
    const s = sweets.find((x) => x.id === id);
    const name = prompt("Name", s.name);
    const category = prompt("Category", s.category);
    const price = prompt("Price", s.price);
    const quantity = prompt("Quantity", s.quantity);
    try {
      const res = await api.put(`/sweets/${id}`, { name, category, price: Number(price), quantity: Number(quantity) });
      setSweets((arr) => arr.map((x) => (x.id === id ? res.data : x)));
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  return (
    <div>
      <h2>Admin - Manage Sweets</h2>
      <form className="admin-form" onSubmit={handleAdd}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
        <input placeholder="Quantity" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} />
        <button type="submit">Add Sweet</button>
      </form>

      <div className="grid">
        {sweets.map((s) => (
          <SweetCard
            key={s.id}
            sweet={s}
            onPurchase={() => {}}
            adminActions={(
              <>
                <button onClick={() => handleUpdate(s.id)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </>
            )}
          />
        ))}
      </div>
    </div>
  );
}
