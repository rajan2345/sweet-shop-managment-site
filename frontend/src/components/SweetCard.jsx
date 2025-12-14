import React from "react";

export default function SweetCard({ sweet, onPurchase, adminActions }) {
  return (
    <div className="sweet-card">
      <div>
        <strong>{sweet.name}</strong> <span className="muted">({sweet.category})</span>
      </div>
      <div>Price: ${sweet.price}</div>
      <div>Quantity: {sweet.quantity}</div>
      <div className="actions">
        <button onClick={() => onPurchase(sweet)} disabled={sweet.quantity <= 0}>
          Purchase
        </button>
        {adminActions}
      </div>
    </div>
  );
}
