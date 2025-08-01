import { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import AddExpenseForm from "./AddExpenseForm";
import { motion } from "framer-motion";

function RecentExpenses() {
  const { user } = useUser();
  const [expenses, setExpenses] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchExpenses = () => {
    if (!user) return;

    fetch(`http://localhost:3000/api/expenses/${user.id}`)
      .then(res => res.json())
      .then(data => setExpenses(data))
      .catch(err => console.error("Error fetching expenses:", err));
  };

  useEffect(() => {
    fetchExpenses();
  }, [user]);

  const totalThisMonth = expenses
    .filter((exp) => {
      const date = new Date(exp.createdAt);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    })
    .reduce((sum, exp) => sum + Number(exp.amount), 0);

  const handleDelete = async (id) => {
    const confirm = window.confirm("Delete this expense?");
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:3000/api/expenses/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setExpenses(expenses.filter((e) => e.id !== id));
      } else {
        console.error("Failed to delete expense");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-indigo-100 via-purple-100 to-rose-100/70 backdrop-blur-sm border border-white/40 rounded-xl p-6 mt-8 max-w-3xl mx-auto shadow-lg transition-all"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-extrabold text-gray-800 tracking-tight">
          Recent Expenses
        </h2>
        <div className="flex items-center gap-6">
          <p className="text-base font-semibold text-indigo-700">
            Total This Month: <span className="text-rose-600">${totalThisMonth.toFixed(2)}</span>
          </p>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 shadow-md hover:shadow-lg"
          >
            {showAddForm ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                Cancel
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Add Expense
              </>
            )}
          </button>
        </div>
      </div>

      {/* Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 p-4 bg-white rounded-lg shadow-inner"
        >
          <AddExpenseForm
            userId={user?.id}
            onAdd={() => {
              fetchExpenses();
              setShowAddForm(false);
            }}
          />
        </motion.div>
      )}

      {/* List */}
      {expenses.length === 0 ? (
        <div className="text-gray-500 text-center py-4 animate-pulse">
          No expenses found. Start by adding one!
        </div>
      ) : (
        <ul className="space-y-3">
          {expenses.map((expense) => (
            <motion.li
              key={expense.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex justify-between items-center p-3 bg-white rounded-lg shadow hover:shadow-md hover:bg-indigo-50 transition-all duration-200"
            >
              <div>
                <p className="text-base font-medium text-gray-700 capitalize">
                  {expense.category}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(expense.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-indigo-600 font-semibold">
                  ${Number(expense.amount).toFixed(2)}
                </span>
                <button
                  onClick={() => handleDelete(expense.id)}
                  className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-md transition"
                >
                  Delete
                </button>
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

export default RecentExpenses;
