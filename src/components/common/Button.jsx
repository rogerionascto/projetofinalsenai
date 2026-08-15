import React from 'react';

/**
 * Componente genérico de Botão
 * Suporta variantes de estilo: primary, secondary, danger, outline.
 */
export function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  type = 'button',
  style = {}
}) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: 'var(--bg-card-hover)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-color)'
        };
      case 'danger':
        return {
          backgroundColor: 'var(--status-negative)',
          color: '#ffffff',
          border: 'none'
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: 'var(--accent-primary)',
          border: '1px solid var(--accent-primary)'
        };
      case 'primary':
      default:
        return {
          backgroundColor: 'var(--accent-primary)',
          color: '#ffffff',
          border: 'none'
        };
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '0.5rem 1rem',
        borderRadius: 'var(--radius-sm)',
        fontSize: '0.875rem',
        fontWeight: 500,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: 'var(--transition-fast)',
        ...getVariantStyles(),
        ...style
      }}
    >
      {children}
    </button>
  );
}
