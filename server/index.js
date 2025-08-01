import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { db } from './db/drizzle.js'
// import { expenses } from './db/schema.js'
import { eq, desc } from "drizzle-orm";
import { expenses, incomes } from './db/schema.js';



dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/expenses', async (req, res) => {
  const { userId, amount, category, createdAt } = req.body
  await db.insert(expenses).values({ userId, amount, category, createdAt })
  res.send({ status: 'ok' })
})

app.get("/api/expenses/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const expensesList = await db
      .select()
      .from(expenses)
      .where(eq(expenses.userId, userId))
      .orderBy(desc(expenses.createdAt))
      .limit(10);

    res.json(expensesList);
  } catch (err) {
    console.error("Failed to fetch expenses", err);
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
});

app.delete("/api/expenses/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await db.delete(expenses).where(eq(expenses.id, Number(id)));
    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete failed:", err);
    res.status(500).json({ error: "Failed to delete expense" });
  }
});


// Get incomes for user
app.get("/api/incomes/:userId", async (req, res) => {
  const { userId } = req.params;
  const result = await db.select().from(incomes).where(eq(incomes.userId, userId));
  res.json(result[0] || { amount: 0 });
});

// Set or update incomes
app.post("/api/incomes", async (req, res) => {
  const { userId, amount } = req.body;

  const existing = await db.select().from(incomes).where(eq(incomes.userId, userId));
  if (existing.length > 0) {
    await db.update(incomes).set({ amount }).where(eq(incomes.userId, userId));
  } else {
    await db.insert(incomes).values({ userId, amount });
  }

  res.json({ success: true });
});




app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000')
})
