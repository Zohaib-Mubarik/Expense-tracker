import React, { useState } from "react";
import { useUser } from "@clerk/clerk-react";

function AddExpenseForm() {
  const { user } = useUser();
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      userId: user.id,
      amount: parseInt(formData.amount),
      category: formData.category,
      createdAt: formData.date,
    };

    try {
      const res = await fetch("http://localhost:3000/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert("Expense added!");
        setFormData({ amount: "", category: "", date: formData.date });
      } else {
        alert("Error adding expense");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Add New Expense</h3>

      <div className="mb-4">
        <label className="block text-sm font-medium">Amount (in PKR)</label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          required
          className="w-full mt-1 px-4 py-2 border rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">Category</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="e.g. Food, Travel"
          required
          className="w-full mt-1 px-4 py-2 border rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          className="w-full mt-1 px-4 py-2 border rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition cursor-pointer"
      >
        Add Expense
      </button>
    </form>
  );
}

export default AddExpenseForm;
