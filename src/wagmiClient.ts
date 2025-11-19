import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, polygon, optimism, arbitrum, base, sepolia } from 'wagmi/chains';

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

if (!projectId) {
	console.warn(
		'⚠️ WalletConnect Project ID is not set. Get one at https://cloud.walletconnect.com'
	);
}

export const config = getDefaultConfig({
	appName: import.meta.env.VITE_APP_NAME || 'RainbowKit Template',
	projectId: projectId || 'YOUR_PROJECT_ID',
	chains: [mainnet, polygon, optimism, arbitrum, base, sepolia],
	ssr: false,
});

