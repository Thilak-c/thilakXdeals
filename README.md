# Game ID Manager

A Next.js application for managing game ID sales and purchases with Convex backend.

## Features

- Add new game IDs with seller information
- Track account credentials (Gmail, passwords, backup accounts)
- Manage pricing (buying price, expected selling price, actual sell price)
- Mark game IDs as sold with buyer information
- Track payment details (online/cash, handler: Thilak/Shubam)
- Filter by status (Available, Sold, Reserved)
- View detailed information for each game ID

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up Convex:
```bash
npx convex dev
```

This will:
- Create a new Convex project (or link to existing)
- Generate your `.env.local` file with Convex URLs
- Start the Convex development server

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Usage

### Adding a Game ID
1. Fill in the form on the left side with:
   - UID (required)
   - Profile image URL (optional)
   - Seller details (name, number, reason)
   - Account credentials (Gmail, password, backup)
   - Pricing information

2. Click "Add Game ID"

### Selling a Game ID
1. Find the game ID in the list
2. Click "Sell" button
3. Fill in buyer information:
   - Buyer name, number, Instagram ID
   - Reason for buying
   - Real sell price
   - Payment method (Online/Cash)
   - Payment handler (Thilak/Shubam)
   - Payment number and notes

4. Click "Mark as Sold"

### Filtering
Use the filter buttons to view:
- All game IDs
- Available only
- Sold only

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Convex (Backend & Database)
