import { useState, useEffect } from 'react';

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  balance: number;
  change24h: number;
  wsSymbol: string;
}

const initialAssets: Asset[] = [
  { id: '1', symbol: 'BTC', name: 'Bitcoin', price: 64230.50, balance: 0.145, change24h: 2.45, wsSymbol: 'BTCUSDT' },
  { id: '2', symbol: 'ETH', name: 'Ethereum', price: 3450.20, balance: 2.400, change24h: -1.12, wsSymbol: 'ETHUSDT' },
  { id: '3', symbol: 'SOL', name: 'Solana', price: 145.80, balance: 35.500, change24h: 5.78, wsSymbol: 'SOLUSDT' }
];

export function useBinanceTicker() {
  const [assets, setAssets] = useState<Asset[]>(initialAssets);

  useEffect(() => {
    const ws = new WebSocket('wss://stream.binance.com:9443/ws/!miniTicker@arr');

    ws.onmessage = (event: MessageEvent) => {
      const data = JSON.parse(event.data);
      console.log("Binance WS data received:", data.length, "tickers");
      
      setAssets(prevAssets => {
        let hasChanges = false;
        
        const updatedAssets = prevAssets.map(asset => {
          const ticker = data.find((t: any) => t.s === asset.wsSymbol);
          
          if (ticker) {
            const currentPrice = parseFloat(ticker.c);
            const openPrice = parseFloat(ticker.o);
            const change = ((currentPrice - openPrice) / openPrice) * 100;
            
            if (asset.price !== currentPrice) {
              hasChanges = true;
              return { ...asset, price: currentPrice, change24h: change };
            }
          }
          return asset;
        });
        
        return hasChanges ? updatedAssets : prevAssets;
      });
    };

    return () => {
      if (ws.readyState === 1) {
        ws.close();
      }
    };
  }, []);

  return assets;
}