"use client";

import { useWallet , WalletName} from "@aptos-labs/wallet-adapter-react";

export function WalletConnection() {
  const { connect, disconnect, connected, account, wallet } = useWallet();

  if (connected && account) {
    return (
      <div className="bg-purple-500 flex items-center justify-between p-4 rounded-lg">
        <div>
          <p>Connected</p>
          <p>
            {account?.address?.toString()}
          </p>
        </div>
        <button className="bg-amber-400 p-3" onClick={disconnect}>
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div>
      <p>Connect your wallet</p>
      <button className="bg-amber-600 p-3" onClick={()=> connect("Petra" as WalletName<"Petra">)}>
        Connect Wallet
      </button>
    </div>
  );
}