import React from 'react';

/**
 * Componente de Badge para indicação de status visual
 * Utilizado em lucros, prejuízos e variações de preço.
 */
export function Badge({ type = 'neutral', children }) {
  const getBadgeStyle = () => {
    switch (type) {
      case 'positive':
        return {
          backgroundColor: 'var(--status-positive-bg)',
          color: 'var(--status-positive)'
        };
      case 'negative':
        return {
          backgroundColor: 'var(--status-negative-bg)',
          color: 'var(--status-negative)'
        };
      case 'neutral':
      default:
        return {
          backgroundColor: 'var(--status-neutral-bg)',
          color: 'var(--status-neutral)'
        };
    }
  };

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.25rem',
      padding: '0.2rem 0.6rem',
      borderRadius: 'var(--radius-sm)',
      fontSize: '0.8rem',
      fontWeight: 600,
      ...getBadgeStyle()
    }}>
      {children}
    </span>
  );
}
