import React from 'react';

/**
 * Componente de Cabeçalho do Dashboard
 * Apresenta a identidade visual do projeto, título acadêmico e timestamp da última atualização.
 */
export function Header({ lastUpdated }) {
  const formattedTime = lastUpdated 
    ? new Date(lastUpdated).toLocaleString('pt-BR', { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
      })
    : null;

  return (
    <header style={{
      backgroundColor: 'rgba(17, 23, 38, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-color)',
      padding: '1.25rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--accent-primary), #1d4ed8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.25rem',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}>
            📈
          </div>
          <div>
            <h1 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              B3 Dashboard
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Acompanhamento Financeiro • Bolsa de Valores Brasileira
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ textAlign: 'right' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--status-positive-bg)',
              color: 'var(--status-positive)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              fontSize: '0.8rem',
              fontWeight: 600
            }}>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: 'var(--status-positive)',
                boxShadow: '0 0 8px var(--status-positive)'
              }} />
              API Conectada (brapi.dev)
            </span>

            {formattedTime && (
              <span style={{ 
                fontSize: '0.75rem', 
                color: 'var(--text-muted)', 
                display: 'block', 
                marginTop: '0.25rem',
                fontWeight: 500
              }}>
                🕒 Última atualização: {formattedTime}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
