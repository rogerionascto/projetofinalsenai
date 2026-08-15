import React, { useState } from 'react';
import { Button } from '../common/Button';

/**
 * Componente de Formulário para Cadastro de Posições na Carteira Simulada
 * 
 * Funcionalidades:
 * - Seletor restrito aos 4 tickers autorizados (PETR4, VALE3, ITUB4, MGLU3)
 * - Campos numéricos para Quantidade (> 0) e Preço de Compra (> 0)
 * - Validações de entrada com mensagens de erro claras em PT-BR
 * - Limpeza automática do formulário após o cadastro com sucesso
 */
export function AddPositionForm({ onAddPosition }) {
  const [ticker, setTicker] = useState('PETR4');
  const [quantidade, setQuantidade] = useState('');
  const [precoCompra, setPrecoCompra] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const allowedTickers = ['PETR4', 'VALE3', 'ITUB4', 'MGLU3'];

  /**
   * Executa a validação dos dados antes de criar a posição
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    // 1. Validação do Ticker
    if (!ticker || !allowedTickers.includes(ticker)) {
      setErrorMessage('Selecione uma ação válida.');
      return;
    }

    // 2. Validação da Quantidade (Obrigatória, número válido e estritamente maior que zero)
    const qtyNum = Number(quantidade);
    if (!quantidade || isNaN(qtyNum) || qtyNum <= 0) {
      setErrorMessage('Informe uma quantidade válida e maior que zero.');
      return;
    }

    // 3. Validação do Preço de Compra (Obrigatório, número válido e estritamente maior que zero)
    const priceNum = Number(precoCompra);
    if (!precoCompra || isNaN(priceNum) || priceNum <= 0) {
      setErrorMessage('Informe um preço de compra maior que zero.');
      return;
    }

    // 4. Adiciona a posição através da função recebida por props
    onAddPosition({
      ticker,
      quantidade: qtyNum,
      precoCompra: priceNum
    });

    // 5. Limpa os campos do formulário para o próximo cadastro
    setQuantidade('');
    setPrecoCompra('');
    setErrorMessage('');
  };

  return (
    <form 
      onSubmit={handleSubmit}
      style={{
        backgroundColor: 'var(--bg-secondary)',
        padding: '1.25rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        marginBottom: '1.5rem'
      }}
    >
      <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem' }}>
        ➕ Nova Posição na Carteira
      </h4>

      {/* Banner de Erro de Validação */}
      {errorMessage && (
        <div style={{
          backgroundColor: 'var(--status-negative-bg)',
          border: '1px solid var(--status-negative)',
          color: 'var(--status-negative)',
          padding: '0.65rem 1rem',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.85rem',
          fontWeight: 500,
          marginBottom: '1rem'
        }}>
          ⚠️ {errorMessage}
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '1rem',
        alignItems: 'end'
      }}>
        {/* Campo Ticker */}
        <div>
          <label 
            htmlFor="ticker-select"
            style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.35rem', fontWeight: 500 }}
          >
            Ação (Ticker)
          </label>
          <select
            id="ticker-select"
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
            style={{
              width: '100%',
              padding: '0.6rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          >
            {allowedTickers.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Campo Quantidade */}
        <div>
          <label 
            htmlFor="quantidade-input"
            style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.35rem', fontWeight: 500 }}
          >
            Quantidade de Ações
          </label>
          <input
            id="quantidade-input"
            type="number"
            min="1"
            step="1"
            placeholder="Ex: 100"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            style={{
              width: '100%',
              padding: '0.6rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          />
        </div>

        {/* Campo Preço de Compra */}
        <div>
          <label 
            htmlFor="precocompra-input"
            style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.35rem', fontWeight: 500 }}
          >
            Preço de Compra (R$)
          </label>
          <input
            id="precocompra-input"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Ex: 35.50"
            value={precoCompra}
            onChange={(e) => setPrecoCompra(e.target.value)}
            style={{
              width: '100%',
              padding: '0.6rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          />
        </div>

        {/* Botão de Envio */}
        <div>
          <Button type="submit" variant="primary" style={{ width: '100%', padding: '0.65rem' }}>
            Adicionar Posição
          </Button>
        </div>
      </div>
    </form>
  );
}
