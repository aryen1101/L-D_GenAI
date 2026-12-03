import { tool } from 'langchain';
import { z } from 'zod';

const expenses = [
  { id: 1, category: 'food', amount: 450 },
  { id: 2, category: 'travel', amount: 1200 },
  { id: 3, category: 'shopping', amount: 2500 },
  { id: 4, category: 'food', amount: 800 },
  { id: 5, category: 'entertainment', amount: 1500 },
  { id: 6, category: 'travel', amount: 600 },
  { id: 7, category: 'food', amount: 950 },
  { id: 8, category: 'shopping', amount: 3000 },
  { id: 9, category: 'utilities', amount: 1800 },
  { id: 10, category: 'entertainment', amount: 700 },
];
const monthlyBudget = 20000;
const sum = (items) => items.reduce((total, expense) => total + expense.amount, 0);

const getTotalExpenses = tool(() => {
  console.log('get_total_expenses {}');
  return { total: sum(expenses) };
}, {
  name: 'get_total_expenses',
  description: 'Get total spending for the month in INR.',
  schema: z.object({}),
});

const getCategoryExpenses = tool(({ category }) => {
  const name = category.trim().toLowerCase();
  const matches = expenses.filter((expense) => expense.category === name);
  console.log('get_category_expenses', JSON.stringify({ category: matches.length ? name : '[unknown category]' }));
  return matches.length ? { category: name, total: sum(matches) } : { message: 'No spending is recorded for that category.' };
}, {
  name: 'get_category_expenses',
  description: 'Get recorded spending for one category in INR.',
  schema: z.object({ category: z.string().trim().min(1).describe('Expense category, such as food or travel') }),
});

const getExpenseBreakdown = tool(() => {
  console.log('get_expense_breakdown {}');
  const breakdown = {};
  for (const { category, amount } of expenses) {
    breakdown[category] = (breakdown[category] ?? 0) + amount;
  }
  const highestCategory = Object.keys(breakdown).sort((a, b) => breakdown[b] - breakdown[a])[0];
  return { breakdown, highestCategory };
}, {
  name: 'get_expense_breakdown',
  description: 'Get spending by category and the highest spending category. Use this for savings suggestions.',
  schema: z.object({}),
});

const getBudgetStatus = tool(({ proposedAmount }) => {
  console.log('get_budget_status', JSON.stringify({ proposedAmount }));
  const total = sum(expenses);
  const remaining = monthlyBudget - total;
  const status = { budget: monthlyBudget, total, remaining };
  if (proposedAmount !== undefined) {
    status.proposedAmount = proposedAmount;
    status.exceedsBy = Math.max(0, proposedAmount - remaining);
  }
  return status;
}, {
  name: 'get_budget_status',
  description: 'Get the monthly budget, total spending, and remaining balance in INR. For a proposed purchase, pass its amount to get the exact overage.',
  schema: z.object({ proposedAmount: z.number().positive().optional().describe('Proposed additional spending in INR') }),
});

export const expenseTools = [getTotalExpenses, getCategoryExpenses, getExpenseBreakdown, getBudgetStatus];
