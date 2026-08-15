import React from 'react';

/**
 * Componente Seletor de Ações
 * Permite alternar entre os tickers autorizados com destaque visual claro e responsivo.
 */
export function StockSelector({ selectedTicker = 'PETR4', onSelectTicker, disabled = false }) {
  const tickers = [
    { symbol: 'PETR4', name: 'Petrobras' },
    { symbol: 'VALE3', name: 'Vale' },
    { symbol: 'ITUB4', name: 'Itaú Unibanco' },
    { symbol: 'MGLU3', name: 'Magalu' }
  ];

  return (
    <div style={{
      display: 'flex',
      gap: '0.5rem',
      backgroundColor: 'var(--bg-secondary)',
      padding: '0.35rem',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-color)',
      maxWidth: '600px',
      width: '100%',
      overflowX: 'auto'
    }}>
      {tickers.map((item) => {
        const isSelected = selectedTicker === item.symbol;
        return (
          <button
            key={item.symbol}
            disabled={disabled}
            onClick={() => onSelectTicker && onSelectTicker(item.symbol)}
            style={{
              flex: 1,
              minWidth: '100px',
              padding: '0.6rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              border: isSelected ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid transparent',
              backgroundColor: isSelected ? 'var(--accent-primary)' : 'transparent',
              color: isSelected ? '#ffffff' : 'var(--text-secondary)',
              fontWeight: isSelected ? 600 : 500,
              fontSize: '0.875rem',
              cursor: disabled ? 'not-allowed' : 'pointer',
              transition: 'var(--transition-fast)',
              boxShadow: isSelected ? '0 4px 14px var(--accent-glow)' : 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.1rem'
            }}
          >
            <span>{item.symbol}</span>
            <span style={{
              fontSize: '0.7rem',
              opacity: isSelected ? 0.9 : 0.6,
              fontWeight: 400
            }}>
              {item.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
