import express from 'express';
import cors from 'cors';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { expenses } from './db/schema.js';
import { eq, desc, asc, and } from 'drizzle-orm';

const app = express();
const port = 3001;

// Database setup
const sqlite = new Database('expenses.db');
const db = drizzle(sqlite);

// Migrate schema (simple version for this assignment)
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS expenses (
    id TEXT PRIMARY KEY,
    amount INTEGER NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    date TEXT NOT NULL,
    idempotency_key TEXT UNIQUE,
    created_at TEXT NOT NULL
  )
`);

app.use(cors()); // In production, you might want to restrict this to your frontend URL
app.use(express.json());

// Validation schemas
const expenseSchema = z.object({
  amount: z.number().int().positive(),
  category: z.string().min(1),
  description: z.string().min(1),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid date format",
  }),
});

// GET /expenses
app.get('/expenses', async (req, res) => {
  try {
    const { category, sort } = req.query;
    
    let query = db.select().from(expenses);
    
    const filters = [];
    if (category) {
      filters.push(eq(expenses.category, category));
    }
    
    if (filters.length > 0) {
      query = query.where(and(...filters));
    }
    
    if (sort === 'date_desc') {
      query = query.orderBy(desc(expenses.date), desc(expenses.createdAt));
    } else if (sort === 'date_asc') {
      query = query.orderBy(asc(expenses.date), asc(expenses.createdAt));
    } else {
       // Default order
       query = query.orderBy(desc(expenses.createdAt));
    }

    const results = await query.all();
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
});

// POST /expenses
app.post('/expenses', async (req, res) => {
  const idempotencyKey = req.header('X-Idempotency-Key');
  
  if (!idempotencyKey) {
    return res.status(400).json({ error: 'X-Idempotency-Key header is required' });
  }

  try {
    // Check for existing expense with this idempotency key
    const existing = await db.select().from(expenses).where(eq(expenses.idempotencyKey, idempotencyKey)).get();
    if (existing) {
      return res.status(200).json(existing); // Return existing resource on retry
    }

    const body = expenseSchema.parse(req.body);
    
    const newExpense = {
      id: nanoid(),
      ...body,
      idempotencyKey,
      createdAt: new Date().toISOString(),
    };

    await db.insert(expenses).values(newExpense).run();
    
    res.status(201).json(newExpense);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error(error);
    res.status(500).json({ error: 'Failed to create expense' });
  }
});

app.listen(port, () => {
  console.log(`Backend listening at http://localhost:${port}`);
});
