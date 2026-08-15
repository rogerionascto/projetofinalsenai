import React from 'react';
import { Button } from './Button';

/**
 * Componente Reutilizável de Exibição de Alertas de Erro Amigáveis
 * 
 * Funcionalidades:
 * - Apresenta título amigável e descrição legível em PT-BR
 * - Oferece botão para tentar a consulta novamente ('onRetry')
 * - Layout responsivo adaptado para desktop, tablet e celular
 */
export function ErrorAlert({ title = 'Aviso de Conexão ou API', message, onRetry }) {
  if (!message) return null;

  return (
    <div style={{
      backgroundColor: 'var(--status-negative-bg)',
      border: '1px solid var(--status-negative)',
      borderRadius: 'var(--radius-md)',
      padding: '1.15rem 1.5rem',
      color: 'var(--text-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1.25rem',
      flexWrap: 'wrap',
      boxShadow: '0 8px 24px rgba(244, 63, 94, 0.15)',
      backdropFilter: 'blur(12px)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: '240px' }}>
        <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>⚠️</span>
        <div>
          <strong style={{ color: 'var(--status-negative)', fontSize: '0.95rem', fontWeight: 700, display: 'block' }}>
            {title}
          </strong>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: 1.4 }}>
            {message}
          </p>
        </div>
      </div>

      {onRetry && (
        <Button 
          variant="danger" 
          onClick={onRetry}
          style={{ padding: '0.6rem 1.1rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
        >
          🔄 Tentar Novamente
        </Button>
      )}
    </div>
  );
}
