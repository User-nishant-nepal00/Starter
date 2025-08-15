const { prisma } = require("../config/prisma");
const { classifyExpense } = require("../utils/categoryMatcher");

async function list(req, res) {
  try {
    const expenses = await prisma.expense.findMany({
      where: { userId: req.user.id },
      orderBy: { date: "desc" }
    });
    res.json(expenses);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
}

async function create(req, res) {
  try {
    const { description, amount } = req.body;
    if (!description || amount == null) {
      return res.status(400).json({ error: "description and amount required" });
    }
    const parsedAmount = Number(amount);
    if (Number.isNaN(parsedAmount)) {
      return res.status(400).json({ error: "amount must be a number" });
    }

    const { category, co2Emission } = classifyExpense(description, parsedAmount);

    const expense = await prisma.expense.create({
      data: {
        description,
        category,
        amount: parsedAmount,
        co2Emission,
        userId: req.user.id
      }
    });
    res.json(expense);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to create expense" });
  }
}

async function update(req, res) {
  try {
    const id = Number(req.params.id);
    const { description, amount, category } = req.body;

    const existing = await prisma.expense.findFirst({ where: { id, userId: req.user.id } });
    if (!existing) return res.status(404).json({ error: "Not found" });

    let newCategory = category || existing.category;
    let newAmount = amount != null ? Number(amount) : existing.amount;

    let co2Emission = existing.co2Emission;
    if (description || amount != null || category) {
      if (!category) {
        const cls = require("../utils/categoryMatcher").classifyExpense(description || existing.description, newAmount);
        newCategory = cls.category;
        co2Emission = cls.co2Emission;
      } else {
        const cls = require("../utils/categoryMatcher").classifyExpense(category, newAmount);
        co2Emission = cls.co2Emission;
      }
    }

    const updated = await prisma.expense.update({
      where: { id },
      data: { description, amount: newAmount, category: newCategory, co2Emission }
    });
    res.json(updated);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to update expense" });
  }
}

async function remove(req, res) {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.expense.findFirst({ where: { id, userId: req.user.id } });
    if (!existing) return res.status(404).json({ error: "Not found" });

    await prisma.expense.delete({ where: { id } });
    res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to delete expense" });
  }
}

async function report(req, res) {
  try {
    const { month, year } = req.query;
    const where = { userId: req.user.id };

    if (month && year) {
      const m = Number(month) - 1;
      const y = Number(year);
      const start = new Date(y, m, 1);
      const end = new Date(y, m + 1, 1);
      where.date = { gte: start, lt: end };
    }

    const expenses = await prisma.expense.findMany({ where });
    const totalCO2 = expenses.reduce((sum, e) => sum + e.co2Emission, 0);
    const byCategory = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.co2Emission;
      return acc;
    }, {});

    res.json({ totalCO2: Number(totalCO2.toFixed(4)), byCategory });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to generate report" });
  }
}

module.exports = { list, create, update, remove, report };
