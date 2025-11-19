import { ConnectButton } from '@rainbow-me/rainbowkit';
import { WalletInfo } from './components/WalletInfo';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>RainbowKit Template</h1>
        <ConnectButton />
      </header>

      <main className="app-main">
        <WalletInfo />
      </main>

      <footer className="app-footer">
        <p>
          Built with{' '}
          <a
            href="https://rainbowkit.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            RainbowKit
          </a>
          {' '}+{' '}
          <a href="https://wagmi.sh" target="_blank" rel="noopener noreferrer">
            Wagmi
          </a>
          {' '}+{' '}
          <a href="https://viem.sh" target="_blank" rel="noopener noreferrer">
            Viem
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
