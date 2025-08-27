import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import CadastrarProduto from "../app/(root)/ProdutosDisponiveis/CadastrarProduto.jsx"; 
import showToast from "../../../src/utils/util";

jest.mock("expo-router", () => ({
  useRouter: () => ({ back: jest.fn() }),
}));

jest.mock("../../../src/utils/util", () => jest.fn());
jest.mock("react-native-flash-message", () => ({
  showMessage: jest.fn(),
  default: jest.fn(),
}));

describe("CadastrarProduto Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("deve renderizar todos os campos do formulário", () => {
    const { getByPlaceholderText, getByText } = render(<CadastrarProduto />);

    expect(getByPlaceholderText("Título do produto")).toBeTruthy();
    expect(getByPlaceholderText("0.00 % (a.a)")).toBeTruthy();
    expect(getByText("Categoria")).toBeTruthy();
    expect(getByText("Salvar")).toBeTruthy();
  });

  it("deve mostrar erro se campos obrigatórios estiverem vazios", async () => {
    const { getByText } = render(<CadastrarProduto />);

    const salvarButton = getByText("Salvar");
    fireEvent.press(salvarButton);

    await waitFor(() => {
      expect(showToast).toHaveBeenCalledWith("Defina um nome para o empréstimo", "danger");
    });
  });

  it("deve permitir preencher campos e chamar handleCreate", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      })
    );

    const { getByText, getByPlaceholderText, getByTestId } = render(<CadastrarProduto />);

    const titleInput = getByPlaceholderText("Título do produto");
    const jurosInput = getByPlaceholderText("0.00 % (a.a)");
    
    fireEvent.changeText(titleInput, "Empréstimo Teste");
    fireEvent.changeText(jurosInput, "10");

    const categoryButton = getByText("Financeiro"); 
    fireEvent.press(categoryButton);

    const salvarButton = getByText("Salvar");
    fireEvent.press(salvarButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
  });
});
