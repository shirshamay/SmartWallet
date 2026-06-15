# SmartWallet
# Description
SmartWallet is a mission driven financial platform built with React and TypeScript to make wealth building accessible to everyone, especially in challenging socioeconomic environments. By leveraging a robust, type-safe architecture and clean code, the platform empowers young users to take control of their future from an early age. Integrating advanced AI insights with an intuitive interface, SmartWallet simplifies complex financial data into actionable steps—all in one place. Built with a focus on a clean code and beautiful UI\UX.

## Live demo 
Link for live demo: https://smartwallet-eta.vercel.app/

## 📸 Screenshots (Work in Progress)
The project is currently under active development.

<img width="700" height="400" alt="image" src="./src/public/assets/documantation/Screenshot 2026-06-15 212104.png" />
<img width="700" height="400" alt="image" src="./src/public/assets/documantation/Screenshot 2026-06-15 212244.png" />
<img width="700" height="400" alt="image" src="./src/public/assets/documantation/Screenshot 2026-06-15 212326.png" />



# Planning & design
<img width="700" height="400" alt="image" src="https://github.com/user-attachments/assets/61b5dc6e-8e45-43b4-934b-93f8ef159658" />


## 📂 Project Structure & Architecture

The codebase follows a strict **Separation of Concerns (SoC)** and modular layout to keep the architecture scalable and clean:

```text
smart-wallet/
├── public/                  # Static assets served directly by Vite
│   ├── assets/              # Global structural images and fonts
│   ├── icons/               # Custom SVG icons and favicons
│   └── documentation/       # screenshots for documentation
├── src/
│   ├
│   ├── components/
│   │   ├── shared/          # Reusable UI elements (navBar,Buttons, Cards, Badges)
│   │   ├── features/        # Domain-specific components (TransactionTable, MarketWatch)
│   │  
│   ├── context/             # Global State Management (WalletContext)
│   ├
│   ├── types/               # Strict TypeScript interfaces and type definitions
│   ├── utils/               # Reusable pure helper functions (Formatters, Calculators)
│   ├── App.tsx              # Root component coordinating state layout
│   └── main.tsx             # Application entry point
├── package.json
└── vite.config.ts

# 🚀 Key features
- Expense Tracking: Log and categorize daily transactions (Coming soon).
- Smart Analytics: Visualize your total balance, income, and expenses with a clean dashboard.
- AI Insights: Get personalized tips for saving and investing based on your data (Planned / In Progress).
- Live Market Rates: Real-time updates from the stock market.

# 🛠️ Tech Stack & Architecture Justification

| Technology | Role in Project | Technical Justification |
| :--- | :--- | :--- |
| **React (v18)** | Component Architecture | Component-driven UI, fast virtual DOM rendering, and predictable state updates. |
| **TypeScript** | Static Type Safety | Enforcing strict type definitions (`CoinData`, `Transaction`) to catch compile-time bugs. |
| **Tailwind CSS** | Styling & Theme | Utility-first design matching the "Zen" aesthetic without inflating the CSS bundle size. |
| **Context API** | Global State Management | Lightweight, native state dispatching for transactions and financial totals without Redux bloat. |
| **React Router v7** | Client-Side Routing | Handling seamless dashboard transitions and deep linking natively. |
| **Vite** | Build Tool & Bundler | Hot Module Replacement (HMR) ensuring an ultra-fast local development cycle. |

## Challenges 
- Challenge: Transforming raw date strings into readable month names for the charts.
Solution: I used slice to extract the month number and mapped it to a name using a lookup object (e.g., "01" -> "Jan").
Logic: I grouped the data by month to calculate total income and expenses for each one.
Result: This created a clean, organized array that the dashboard can easily display.
- Challenge: Avoiding code duplication when calculating financial totals for different transaction types (Incomes vs. Expenses).
Solution: Instead of writing separate logic for each type, I applied the DRY (Don't Repeat Yourself) principle by creating a reusable helper function. This function uses filter and reduce to dynamically calculate totals based on the transaction type, making the codebase more maintainable and scalable.
- Challenge: I struggled with responsiveness in mobile and tablets, because the challenge was how to make the graphs and transactions tables responsive
and readable in small screens. 
Solution: I tried first to use techniques of truncate and text alignment however it didn't solve it properly so I tried to give more height to the 
graphs cards and smaller width, also I change the tables of transactions from grid in desktops to flex in mobiles and tablets in order to keep everything clear without breaking the cards or harming the UX.
- Challenge: Initially, when building the addTransaction function in WalletContext, I attempted to initialize a new transaction by fetching the entire existing array and manually creating an object with empty values.
Solution: Later I realized that I didn't need to do that since I already had a well-defined Transaction interface in TypeScript, so I need to put it in. I did let transactionList = [...transactions, Transaction].
- Challenge: At first I wanted to add the local storage method in order to save the transaction the user added or deleted , I got stucked when adding a new
transaction the date was lifted up without the consideration of looking at the ordering of the dates 
Solution: I added a if else statement inside useState
and checked if its coming from local storage make it an object so I can add it to the tranaction later if not return only mockTransactions array
then I created the sortedTransaction array to sort the transactions in the state to order the dated an example: `const sortedTransactions = [...transactions].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });`
- Challenge: Displaying a lightweight 24-hour price trend graph (Sparkline) for crypto cards without bloating the application with heavy third-party charting libraries.
  Solution: Instead of creating a lot of graphs to be displayed in each card just for a mini-graph, which would negatively impact the bundle size and performance, I built a custom SVG-based Sparkline from scratch. I created a reusable helper function in TypeScript that isolates the last 24 hours of data, normalizes the cryptocurrency price range (mapping min/max prices to a fixed pixel boundary), and translates raw numbers into a single SVG polyline coordinate string (`X,Y`). 
  Result: A highly performant, zero dependency, and pixel perfect trend line that aligns with the app's clean design philosophy without compromising Lighthouse performance scores.

## 🗺️ Planned roadmap (soon updates)
### 🔐 Backend & Security (Full-Stack Evolution)
- **Custom Backend Integration:** Migrate to a full-stack architecture by building a robust server using **Node.js + Express** or **Next.js API Routes**.
- **User Authentication:** Implement secure User Authentication and Session Management using **JWT (JSON Web Tokens)**, with encrypted password hashing (bcrypt) and protected private routes.
- **Database Persistence:** Integrate a relational or non relational database (such as **MongoDB** or **PostgreSQL**) to permanently store, update, and manage user financial profiles and custom transaction histories.

### 🤖 Intelligent Features
- **AI-Powered Financial Insights:** Integrate OpenAI / Gemini API to analyze user spending habits and generate personalized, contextual tips for cutting expenses and maximizing investment potential.

### 🎨 Advanced UX & Micro-Interactions
- **Premium Animations & Micro-Interactions:** Integrate a performance-optimized implementation of **Framer Motion** (utilizing `LazyMotion` to maintain high Lighthouse scores) for smooth dashboard transitions, interactive hover states, and dynamic component rendering.
- **Dark Mode Support:** Implement a clean, accessible Dark Mode toggle matching the system's "Zen" design philosophy using Tailwind CSS variables.

## 📚 What I Learned
- Building reusable UI components
- Data visualization with charts
- Working with TypeScript interfaces and union types
- How to use map, reduce, filter properly
- Working with libraries like recharts, lucide-react, React Router v7.
- JS dates start from 0-11
- Responsiveness with Tailwind CSS on graphs.
- calculation of mini charts and SVG NATIVE - better for performance!

⚙️ Installation & Available Scripts
Before running the project, ensure you have Node.js installed on your machine.
1. Installation
Clone the repository and install the project dependencies:

Bash
git clone [https://github.com/Shir/smart-wallet.git](https://github.com/Shir/smart-wallet.git)
cd smart-wallet
npm install
2. Available Scripts
In the project directory, you can run the following commands:

🚀 Development Server
Runs the app in development mode with fast Hot Module Replacement (HMR).

Bash
npm run dev

🧪 Running Tests
Executes the test suite using Vitest to verify core business logic and context providers:

Bash
npm run test
📦 Production Build
Builds the application for production to the dist folder. It correctly bundles React in production mode and optimizes the build for the best performance.

Bash
npm run build
🔍 Linting & Code Quality
Runs ESLint to check the codebase for code style inconsistencies and static analysis errors:

Bash
npm run lint