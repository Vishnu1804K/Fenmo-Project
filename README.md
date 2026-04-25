# Fenmo-Project

A robust, minimal full-stack Expense Tracker built for reliability in real-world conditions.

## Features

- **Ultra-Minimalist UI**: Clean, light-mode interface focused on clarity and ease of use.
- **Production-Ready Backend**: Express.js with SQLite persistence and Drizzle ORM.
- **Reliability (Idempotency)**: Implemented `X-Idempotency-Key` mechanism to prevent duplicate entries during network retries or accidental double-clicks.
- **Data Integrity**: Integer-based money handling (cents) to avoid floating-point rounding errors.
- **Sorting & Filtering**: Chronological sorting and category-based filtering.

## Tech Stack

- **Frontend**: React, Vite, Vanilla CSS (Custom Design System).
- **Backend**: Express.js, SQLite, Drizzle ORM.
- **Icons**: Lucide React.
- **Typography**: Outfit & Inter.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Vishnu1804K/Fenmo-Project.git
   cd Fenmo-Project
   ```

2. Install dependencies for both Backend and Frontend:
   ```bash
   # In root directory
   cd backend && npm install
   cd ../frontend && npm install
   ```

### Running Locally

1. Start the Backend server (runs on port 3001):
   ```bash
   cd backend
   npm start
   ```

2. Start the Frontend development server (runs on port 3000):
   ```bash
   cd frontend
   npm run dev
   ```

## Design Principles

- **Simplicity**: The UI is designed to be "simple but modern", reducing visual noise to focus on the core task of expense tracking.
- **Robustness**: Idempotency and integer-based math ensure the application behaves correctly even with unreliable networks.
- **Premium Feel**: High-quality typography and subtle micro-animations provide a premium user experience without heavy libraries.
