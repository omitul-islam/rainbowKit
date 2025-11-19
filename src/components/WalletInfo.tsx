import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useBalance } from 'wagmi';
import './WalletInfo.css';

export function WalletInfo() {
  const { address, isConnected, chain } = useAccount();
  const { data: balance } = useBalance({ address });

  if (!isConnected) {
    return (
      <div className="wallet-info">
        <h2>Welcome to RainbowKit</h2>
        <p>Connect your wallet to get started</p>
        <ConnectButton />
      </div>
    );
  }

  return (
    <div className="wallet-info">
      <h2>Wallet Connected</h2>
      <div className="info-grid">
        <div className="info-item">
          <span className="label">Address:</span>
          <span className="value">{address}</span>
        </div>
        <div className="info-item">
          <span className="label">Network:</span>
          <span className="value">{chain?.name}</span>
        </div>
        <div className="info-item">
          <span className="label">Balance:</span>
          <span className="value">
            {balance
              ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}`
              : 'Loading...'}
          </span>
        </div>
      </div>
      <ConnectButton />
    </div>
  );
}
