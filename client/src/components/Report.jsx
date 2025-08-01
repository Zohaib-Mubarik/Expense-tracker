import { useEffect, useRef, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const COLORS = [
  "#6366F1", // indigo-500
  "#F43F5E", // rose-500
  "#10B981", // emerald-500
  "#F59E0B", // amber-500
  "#06B6D4", // cyan-500
  "#8B5CF6"  // violet-500
];

function Report() {
  const { user } = useUser();
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState(0);
  const reportRef = useRef();

  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:3000/api/incomes/${user.id}`)
      .then(res => res.json())
      .then(data => setIncome(Number(data.amount || 0)))
      .catch(err => console.error("Error fetching income:", err));

    fetch(`http://localhost:3000/api/expenses/${user.id}`)
      .then(res => res.json())
      .then(data => setExpenses(data))
      .catch(err => console.error("Error fetching expenses:", err));
  }, [user]);

  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const remaining = income - totalExpenses;

  const expensesByCategory = expenses.reduce((acc, exp) => {
    const category = exp.category;
    acc[category] = (acc[category] || 0) + Number(exp.amount);
    return acc;
  }, {});

  const chartData = Object.entries(expensesByCategory).map(([category, value]) => ({
    name: category,
    value
  }));

  const handleDownloadPDF = async () => {
    const element = reportRef.current;
    try {
      // Create a temporary clone of the report element
      const clone = element.cloneNode(true);

      // Simplify styles to avoid unsupported color formats
      const elementsWithGradient = clone.querySelectorAll(
        '[class*="bg-gradient"], [class*="from-"], [class*="via-"], [class*="to-"]'
      );
      elementsWithGradient.forEach(el => {
        el.style.background = "#FFFFFF"; // Replace gradients with a solid color
        el.style.color = "#000000"; // Ensure text is readable
      });

      // Append the clone to the body (off-screen) to render it
      clone.style.position = "absolute";
      clone.style.left = "-9999px";
      document.body.appendChild(clone);

      // Use html2canvas to capture the simplified clone
      const canvas = await html2canvas(clone, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Monthly_Report_${new Date().toISOString().split("T")[0]}.pdf`);

      // Clean up the cloned element
      document.body.removeChild(clone);
    } catch (error) {
      console.error("PDF generation failed:", error);
    }
  };

  return (
    <div className="mt-8 max-w-5xl mx-auto px-4">
      <div className="flex justify-end mb-4">
        <button
          onClick={handleDownloadPDF}
          className="bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium shadow hover:opacity-90 transition"
        >
          Download PDF
        </button>
      </div>

      <div
        ref={reportRef}
        className="bg-white/80 dark:bg-zinc-900/90 backdrop-blur-md text-zinc-800 dark:text-zinc-100 shadow-2xl rounded-2xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-indigo-600">
          Monthly Report
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-indigo-100 dark:bg-indigo-900 p-6 rounded-xl shadow-md">
            <p className="text-zinc-600 dark:text-zinc-300">Income</p>
            <p className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">${income}</p>
          </div>
          <div className="bg-rose-100 dark:bg-rose-900 p-6 rounded-xl shadow-md">
            <p className="text-zinc-600 dark:text-zinc-300">Total Expenses</p>
            <p className="text-2xl font-bold text-rose-700 dark:text-rose-300">${totalExpenses}</p>
          </div>
          <div className="bg-emerald-100 dark:bg-emerald-900 p-6 rounded-xl shadow-md">
            <p className="text-zinc-600 dark:text-zinc-300">Remaining</p>
            <p className={`text-2xl font-bold ${
              remaining < 0
                ? "text-rose-700 dark:text-rose-400"
                : "text-emerald-700 dark:text-emerald-400"
            }`}>
              ${remaining}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mt-6 mb-2">Spending by Category</h3>
          {chartData.length === 0 ? (
            <p className="text-zinc-500 dark:text-zinc-400">No expenses recorded.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {chartData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default Report;