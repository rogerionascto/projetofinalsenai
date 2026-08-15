import React from 'react';

/**
 * Componente de Skeleton para estado de carregamento assíncrono
 */
export function LoadingSkeleton({ height = '100px', width = '100%' }) {
  return (
    <div 
      style={{
        height,
        width,
        backgroundColor: 'var(--bg-card-hover)',
        borderRadius: 'var(--radius-sm)',
        opacity: 0.6,
        animation: 'pulse 1.5s infinite ease-in-out'
      }}
    />
  );
}
