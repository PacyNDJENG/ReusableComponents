# PROJECT: React Fintect UI Components

# description
A collection of reusable React components built with TypeScript and Tailwind CSS.It comprises a GoalSaving, A WalletCard, A SavingBoxCard and an InvestCard.

## Preview
![Dashboard preview](./screenshots/dashboard.png)

## Features
- Reusable React components
- Responsive layouts
- Tailwind CSS styling
- TypeScript support
- Accessible UI elements

## Tech Stack
- React
- TypeScript
- Tailwind CSS
- Vite
- Lucide React

### Installation

clone the repository :
```bash
git clone https://github.com/PacyNDJENG/ReusableComponents.git
cd ReusabeComponents
```

Install the dependencies:

```bash
npm install
npm i
npm install lucide-react


### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```


#### Project Structure

```text
src/
├── components/
│   ├── Cards/
|   |     |__GoalSavings
|   |     |__InvestCard
|   |     |__SavingsBoxCard
|   |     |__WalletCard
│   ├── UI/
|        |__Badge
│   ├── routes/
│   └── Data/
|         |__data
|         |__FinanceCard
├── pages/
├── App.tsx
└── root.tsx
```

##### Deployment

# Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

# DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Deploy the output of `npm run build`

```text
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```
