// SemEmprestimos.test.jsx
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SemEmprestimos from '../src/components/SemEmprestimos.jsx';
import { useRouter } from 'expo-router';

jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
}));

describe('SemEmprestimos', () => {
  it('renderiza o estado vazio corretamente e botão funciona', () => {
    const pushMock = jest.fn();
    useRouter.mockReturnValue({ push: pushMock });

    const { getByText } = render(<SemEmprestimos />);

    // Verifica se os textos estão presentes
    expect(getByText('Você não tem empréstimos cadastrados')).toBeTruthy();
    expect(getByText('Cadastre novos produtos de empréstimo')).toBeTruthy();
    expect(getByText('Cadastrar empréstimo')).toBeTruthy();

    // Verifica se o botão chama router.push corretamente
    fireEvent.press(getByText('Cadastrar empréstimo'));
    expect(pushMock).toHaveBeenCalledWith('ProdutosDisponiveis/CadastrarProduto');
  });
});
