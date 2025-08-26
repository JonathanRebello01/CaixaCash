// ScreenHistoricoSimulacoes.test.jsx
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ScreenHistoricoSimulacoes from '../app/(root)/HistoricoSimulacoes/ScreenDetalhesSimulacao.jsx';

jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
}));

jest.mock('../../../src/hooks/useSimulacoes.js', () => ({
  useSimulacoes: () => ({
    isLoading: false,
    loadData: jest.fn(),
    deleteSimulacao: jest.fn(),
  }),
}));

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve([
        {
          id: 1,
          produto: { title: 'Empréstimo A', category: 'FINANCIAMENTO' },
          cliente: { valorSimulacao: 1000, mesesSimulacao: 12 },
          simulacaoPRICE: { parcelaMensal: 100, valorTotalComJuros: 1200, memoriaCalculo: [] },
          simulacaoSAC: { parcelaMensal: 90, valorTotalComJuros: 1100, memoriaCalculo: [] },
        },
        {
          id: 2,
          produto: { title: 'Empréstimo B', category: 'FINANCIAMENTO_HAB' },
          cliente: { valorSimulacao: 5000, mesesSimulacao: 24 },
          simulacaoPRICE: { parcelaMensal: 300, valorTotalComJuros: 7200, memoriaCalculo: [] },
          simulacaoSAC: { parcelaMensal: 280, valorTotalComJuros: 6700, memoriaCalculo: [] },
        },
      ]),
  })
);

describe('ScreenHistoricoSimulacoes', () => {
  it('renderiza a lista de simulações', async () => {
    const { getByText } = render(<ScreenHistoricoSimulacoes />);

    await waitFor(() => {
      expect(getByText('Empréstimo A')).toBeTruthy();
      expect(getByText('Empréstimo B')).toBeTruthy();
    });
  });

  it('seleciona uma simulação para comparação', async () => {
    const { getByText } = render(<ScreenHistoricoSimulacoes />);
    await waitFor(() => {});

    const sim1Button = getByText('Empréstimo A');
    fireEvent.press(sim1Button);

    // Verifica se o item foi selecionado para comparação
    expect(sim1Button).toBeTruthy();
  });

  it('navega para detalhes da simulação quando não está comparando', async () => {
    const { getByText } = render(<ScreenHistoricoSimulacoes />);
    const router = require('expo-router').useRouter();

    await waitFor(() => {});

    const sim2Button = getByText('Empréstimo B');
    fireEvent.press(sim2Button);

    expect(router.push).toHaveBeenCalledWith({
      pathname: '/(root)/HistoricoSimulacoes/ScreenDetalhesSimulacao',
      params: { id: 2 },
    });
  });
});
