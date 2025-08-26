import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import ProdutosDisponiveis from "../app/(root)/ProdutosDisponiveis/index";
import { useRouter } from "expo-router";
import showToast from "../../../src/utils/util";

// Mock do router
jest.mock("expo-router", () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn() }),
  useFocusEffect: (callback) => callback(),
}));

// Mock do hook useEmprestimos
jest.mock("../../../src/hooks/useEmprestimos", () => ({
  useEmprestimos: () => ({
    emprestimos: [
      { id: 1, title: "Empréstimo Teste", prazo: 12, juros: 10 },
      { id: 2, title: "Outro Empréstimo", prazo: 24, juros: 8 },
    ],
    isLoading: false,
    loadData: jest.fn(),
    deleteEmprestimo: jest.fn(),
  }),
}));

// Mock do util showToast
jest.mock("../../../src/utils/util", () => jest.fn());

describe("ProdutosDisponiveis Component", () => {
  it("renderiza o botão de cadastrar empréstimo", () => {
    const { getByText } = render(<ProdutosDisponiveis />);
    expect(getByText("+ Cadastrar Empréstimo")).toBeTruthy();
  });

  it("exibe os produtos cadastrados", () => {
    const { getByText } = render(<ProdutosDisponiveis />);
    expect(getByText("Empréstimo Teste")).toBeTruthy();
    expect(getByText("Outro Empréstimo")).toBeTruthy();
  });

  it("chama showToast quando valor ou meses inválidos na simulação", () => {
    const { getByText, getAllByText } = render(<ProdutosDisponiveis />);

    const simularButtons = getAllByText("Simular"); // ajuste se o texto do botão for diferente
    fireEvent.press(simularButtons[0]);

    expect(showToast).toHaveBeenCalled();
  });

  it("abre o modal de exclusão ao clicar em deletar", () => {
    const { getAllByText, getByText } = render(<ProdutosDisponiveis />);
    const deleteButtons = getAllByText("Excluir"); // ajuste se o texto do botão for diferente
    fireEvent.press(deleteButtons[0]);

    expect(getByText("Tem certeza que deseja excluir este produto?")).toBeTruthy();
  });
});
