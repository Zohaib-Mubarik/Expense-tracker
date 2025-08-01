import React from "react";

function SummaryCards({ incomes = 0, expenses = 0 }) {
  const balance = incomes - expenses;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-sm text-gray-500">Total Balance</h3>
        <p className="text-xl font-bold text-indigo-600">${balance}</p>
      </div>
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-sm text-gray-500">income</h3>
        <p className="text-xl font-bold text-green-600">${incomes}</p>
      </div>
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-sm text-gray-500">Expenses</h3>
        <p className="text-xl font-bold text-red-600">${expenses}</p>
      </div>
    </div>
  );
}

export default SummaryCards;
