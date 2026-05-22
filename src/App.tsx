import React, { useMemo, useEffect } from 'react';
import { useBinanceTicker } from './hooks/useBinanceTicker';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import './styles/global.css';

// Функция генерации данных для мини-графиков (тренда)
const generateSparklineData = (currentPrice: number, change: number) => {
  const points = [];
  let price = currentPrice / (1 + change / 100);
  const step = (currentPrice - price) / 20;
  
  for (let i = 0; i <= 20; i++) {
    const noise = (Math.random() - 0.5) * Math.abs(step) * 5;
    points.push({ value: price + (step * i) + noise });
  }
  points[20] = { value: currentPrice };
  return points;
};

export default function App() {
  const assets = useBinanceTicker();
  
  // Инициализация Telegram Web App SDK
  useEffect(() => {
    // @ts-ignore
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
    }
  }, []);

  const totalBalance = assets.reduce((acc, asset) => acc + (asset.price * asset.balance), 0);
  
  const previousTotalBalance = assets.reduce((acc, asset) => {
    const previousPrice = asset.price / (1 + (asset.change24h / 100));
    return acc + (previousPrice * asset.balance);
  }, 0);
  
  const globalChange = previousTotalBalance > 0 
    ? ((totalBalance - previousTotalBalance) / previousTotalBalance) * 100 
    : 0;

  return (
    <main className="app-container">
      <header className="portfolio-header">
        <span className="label">Total Balance</span>
        <h1 className="balance">
          ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h1>
        <span className={`change-badge ${globalChange >= 0 ? 'positive' : 'negative'}`}>
          {globalChange > 0 ? '+' : ''}{globalChange.toFixed(2)}% (24h)
        </span>
      </header>

      <section className="action-bar">
        <button className="btn primary">Buy / Sell</button>
        <button className="btn secondary">Transfer</button>
      </section>

      <section className="holdings-section">
        <h2 className="section-title">Holdings</h2>
        <div className="holdings-grid">
          {assets.map(asset => {
            const fiatValue = asset.price * asset.balance;
            const isPositive = asset.change24h >= 0;
            const chartColor = isPositive ? '#32D74B' : '#FF453A';
            
            const chartData = useMemo(() => 
              generateSparklineData(asset.price, asset.change24h), 
              [asset.change24h]
            );

            return (
              <article key={asset.id} className="asset-card">
                <div className="asset-row">
                  <div className="asset-identity">
                    <span className="symbol">{asset.symbol}</span>
                    <span className="name">{asset.name}</span>
                  </div>
                  <div className="asset-values">
                    <span className="fiat-value">
                      ${fiatValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="crypto-balance">
                      {asset.balance} {asset.symbol}
                    </span>
                  </div>
                </div>

                <div style={{ height: '60px', width: '100%', marginTop: '16px', marginBottom: '8px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <YAxis domain={['dataMin', 'dataMax']} hide />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke={chartColor} 
                        strokeWidth={2} 
                        dot={false}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="asset-footer">
                  <span className="price">${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  <span className={`change ${isPositive ? 'text-positive' : 'text-negative'}`}>
                    {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}