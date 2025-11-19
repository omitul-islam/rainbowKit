# RainbowKit Template

A production-ready, plug-and-play Web3 DApp starter template built with **RainbowKit**, **Wagmi**, and **Viem**. This template follows industry best practices and provides a clean foundation for building Ethereum-based applications.

## 🚀 Features

- ⚡️ **Vite** - Lightning-fast development with HMR
- 🌈 **RainbowKit** - Beautiful, customizable wallet connection UI
- 🔌 **Wagmi** - React Hooks for Ethereum
- 🔗 **Viem** - TypeScript-first Ethereum library
- 🎨 **Modern UI** - Clean, responsive design with dark/light mode support
- 📱 **Mobile Responsive** - Optimized for all screen sizes
- 🛠️ **TypeScript** - Full type safety
- 🧹 **ESLint + Prettier** - Code quality and formatting
- 🎯 **Industry Standard** - Following best practices and conventions

## 📋 Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A WalletConnect Project ID (free) - [Get one here](https://cloud.walletconnect.com)

## 🏁 Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd rainbowKit

# Install dependencies
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your WalletConnect Project ID:

```env
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here
VITE_APP_NAME=My RainbowKit App
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view your app.

## 🔧 Configuration

### Supported Chains

By default, the template supports:
- Ethereum Mainnet
- Polygon
- Optimism
- Arbitrum
- Base
- Sepolia (testnet)

To customize chains, edit `src/wagmiClient.ts`:

```typescript
import { mainnet, polygon, /* add more chains */ } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: import.meta.env.VITE_APP_NAME || 'RainbowKit Template',
  projectId: projectId || 'YOUR_PROJECT_ID',
  chains: [mainnet, polygon /* customize your chains */],
  ssr: false,
});
```

### RainbowKit Customization

Customize wallet appearance and behavior in `src/main.tsx`:

```typescript
<RainbowKitProvider
  theme={darkTheme()} // or lightTheme(), midnightTheme()
  coolMode // Enable fun animations
>
  <App />
</RainbowKitProvider>
```

See [RainbowKit docs](https://rainbowkit.com/docs/theming) for more options.

## 📁 Project Structure

```
rainbowKit/
├── src/
│   ├── components/
│   │   ├── WalletInfo.tsx       # Wallet connection status component
│   │   └── WalletInfo.css       # Component styles
│   ├── App.tsx                  # Main application component
│   ├── App.css                  # Application styles
│   ├── main.tsx                 # Application entry point
│   ├── wagmiClient.ts           # Wagmi/RainbowKit configuration
│   └── index.css                # Global styles
├── public/                      # Static assets
├── .env.example                 # Environment variables template
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite configuration
```

## 🎯 Available Scripts

```bash
# Development
npm run dev              # Start dev server

# Building
npm run build            # Build for production
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint errors
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm run type-check       # Run TypeScript type checking
```

## 🔌 Key Components

### WalletInfo Component

Displays wallet connection status and information:
- Connection button (disconnected state)
- Wallet address
- Current network
- Native token balance

Usage:
```tsx
import { WalletInfo } from './components/WalletInfo';

function App() {
  return <WalletInfo />;
}
```

### Using Wagmi Hooks

```tsx
import { useAccount, useBalance, useSignMessage } from 'wagmi';

function MyComponent() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const { signMessage } = useSignMessage();

  // Your component logic
}
```

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Environment Variables in Production

Make sure to set these environment variables in your hosting platform:
- `VITE_WALLETCONNECT_PROJECT_ID`
- `VITE_APP_NAME`

## 📚 Resources

- [RainbowKit Documentation](https://rainbowkit.com)
- [Wagmi Documentation](https://wagmi.sh)
- [Viem Documentation](https://viem.sh)
- [Vite Documentation](https://vitejs.dev)
- [WalletConnect Cloud](https://cloud.walletconnect.com)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this template for your projects!

---

**Ready to build?** Just connect your wallet and start coding! 🚀
