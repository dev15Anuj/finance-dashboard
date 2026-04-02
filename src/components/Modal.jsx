import { useState } from "react";
import { TRANSACTION_CATEGORIES } from "../data/constants.js";

export default function Modal({ onClose, onSave, initial }) {
  const [form, setForm] = useState(
    initial || {
      description: "",
      amount: "",
      category: "food",
      type: "expense",
      date: new Date().toISOString().slice(0, 10),
    },
  );

  const updateField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSave = () => {
    if (!form.description.trim() || !form.amount) return;
    onSave({ ...form, amount: Number(form.amount) });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-panel">
        <div className="modal-header">
          <h3>{initial ? "Edit Transaction" : "Add Transaction"}</h3>
          <button type="button" className="icon-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="field">
            <label>Description</label>
            <input
              value={form.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              placeholder="e.g. Grocery Shopping"
            />
          </div>

          <div className="grid-2">
            <div className="field">
              <label>Amount (₹)</label>
              <input
                type="number"
                value={form.amount}
                onChange={(event) => updateField("amount", event.target.value)}
                placeholder="0"
              />
            </div>
            <div className="field">
              <label>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(event) => updateField("date", event.target.value)}
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="field">
              <label>Type</label>
              <select
                value={form.type}
                onChange={(event) => updateField("type", event.target.value)}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div className="field">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(event) =>
                  updateField("category", event.target.value)
                }
              >
                {TRANSACTION_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="button" className="btn-primary" onClick={handleSave}>
            {initial ? "Update" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
