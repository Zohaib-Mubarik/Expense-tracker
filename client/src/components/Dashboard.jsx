import { useState, useEffect } from "react";
import { useUser, SignInButton } from "@clerk/clerk-react";
import SummaryCards from "./SummaryCards";
import AddExpenseForm from "./AddExpenseForm";
import { motion } from "framer-motion";

function Dashboard() {
  const { user } = useUser();
  const [expenses, setExpenses] = useState([]);
  const [incomes, setincomes] = useState(0);
  const [incomesInput, setincomesInput] = useState("");
  const [showAddExpenseForm, setShowAddExpenseForm] = useState(false);

  const fetchDashboardData = () => {
    if (!user) return;

    fetch(`http://localhost:3000/api/expenses/${user.id}`)
      .then((res) => res.json())
      .then((data) => setExpenses(data))
      .catch((err) => console.error("Error fetching expenses:", err));

    fetch(`http://localhost:3000/api/incomes/${user.id}`)
      .then((res) => res.json())
      .then((data) => setincomes(Number(data.amount) || 0))
      .catch((err) => console.error("Error fetching incomes:", err));
  };

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const handleSetincomes = (e) => {
    e.preventDefault();
    const value = parseFloat(incomesInput);
    if (!isNaN(value)) {
      setincomes(value);
      setincomesInput("");

      fetch("http://localhost:3000/api/incomes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, amount: value }),
      })
        .then(() => fetchDashboardData())
        .catch((err) => console.error("Error saving incomes:", err));
    }
  };

  const incomeUsed = incomes > 0 ? (totalExpenses / incomes) * 100 : 0;

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8 px-4"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-yellow-100 to-pink-200 bg-clip-text text-transparent">
            ExpenseTracker
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Track your expenses. Visualize your budget. Plan smarter.
          </p>
          <SignInButton>
            <button className="mt-6 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
              Get Started
            </button>
          </SignInButton>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto space-y-10"
      >
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-indigo-600 to-purple-500 text-transparent bg-clip-text">
          Welcome, {user?.fullName || "User"}
        </h1>

        {/* Summary Cards */}
        <div className="bg-white/40 backdrop-blur-lg shadow-xl border border-white/30 rounded-xl p-6 hover:shadow-2xl transition duration-300">
          <SummaryCards incomes={incomes} expenses={totalExpenses} />
        </div>

        {/* Progress Bar */}
        <div className="bg-white/40 backdrop-blur-lg shadow-lg border border-white/30 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3 text-gray-800">Budget Usage</h3>
          <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${incomeUsed > 100 ? 100 : incomeUsed}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {incomeUsed.toFixed(1)}% of income spent
          </p>
        </div>

        {/* Income Form */}
        <div className="bg-white/40 backdrop-blur-lg shadow-lg border border-white/30 rounded-xl p-6 max-w-md mx-auto hover:shadow-2xl transition duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Set Monthly Income</h3>
          <div className="space-y-4">
            <input
              type="number"
              step="0.01"
              placeholder="Enter income amount"
              value={incomesInput}
              onChange={(e) => setincomesInput(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 transition"
            />
            <button
              type="button"
              onClick={handleSetincomes}
              className="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm0 10c-3.313 0-6-2.687-6-6s2.687-6 6-6 6 2.687 6 6-2.687 6-6 6z"
                />
              </svg>
              Update Income
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Dashboard;
