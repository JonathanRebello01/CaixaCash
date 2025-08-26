// CardSimulacao.test.jsx
import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import CardSimulacao from "../src/components/CardSimulacao.jsx";
import { COLORS } from "../styles/COLORS";

// Mock do Ionicons
jest.mock("@expo/vector-icons", () => ({
  Ionicons: ({ name }) => <>{name}</>,
}));

// Mock do ConfirmDialog
jest.mock("./ConfirmDialog.jsx", () => ({
  ConfirmDialog: ({ open, onConfirm, onOpenChange }) => (
    <>{open && <button onClick={onConfirm}>Confirm</button>}</>
  ),
}));

const item = {
  id: "1",
  produto: { title: "Produto Teste", category: "FINANCIAMENTO" },
  cliente: { valorSimulacao: "10000", mesesSimulacao: 12 },
  simulacaoPRICE: { parcelaMensal: "1000", valorTotalComJuros: "12000" },
  simulacaoSAC: { parcelaMensal: "1100", valorTotalComJuros: "12100" },
};

describe("CardSimulacao", () => {
  const onToggle = jest.fn();
  const onPress = jest.fn();
  const onDelete = jest.fn();

  it("renderiza informações básicas e ícone correto", () => {
    const { getByText } = render(
      <CardSimulacao item={item} mode="PRICE" onToggle={onToggle} onPress={onPress} onDelete={onDelete} />
    );

    expect(getByText("Produto Teste")).toBeTruthy();
    expect(getByText("Valor solicitado")).toBeTruthy();
    expect(getByText("R$ 10.000,00")).toBeTruthy();
    expect(getByText("Prazo")).toBeTruthy();
    expect(getByText("12 meses")).toBeTruthy();
    expect(getByText("Total com juros")).toBeTruthy();
    expect(getByText("R$ 12.000,00")).toBeTruthy();
    expect(getByText("Parcela mensal")).toBeTruthy();
    expect(getByText("R$ 1.000,00")).toBeTruthy();
  });

  it("chama onToggle ao clicar no botão de modo", () => {
    const { getByText } = render(
      <CardSimulacao item={item} mode="PRICE" onToggle={onToggle} onPress={onPress} onDelete={onDelete} />
    );

    fireEvent.press(getByText("Exibindo: PRICE"));
    expect(onToggle).toHaveBeenCalled();
  });

  it("abre o modal de confirmação e chama onDelete ao confirmar", () => {
    const { getByText } = render(
      <CardSimulacao item={item} mode="PRICE" onToggle={onToggle} onPress={onPress} onDelete={onDelete} />
    );

    // Abre modal
    fireEvent.press(getByText("close"));
    // Clica no botão Confirm do ConfirmDialog mockado
    fireEvent.press(getByText("Confirm"));
    expect(onDelete).toHaveBeenCalledWith("1");
  });

  it("chama onPress ao clicar no card", () => {
    const { getByText } = render(
      <CardSimulacao item={item} mode="PRICE" onToggle={onToggle} onPress={onPress} onDelete={onDelete} />
    );

    fireEvent.press(getByText("Produto Teste"));
    expect(onPress).toHaveBeenCalled();
  });

  it("altera valores se modo SAC for selecionado", () => {
    const { getByText, queryByText } = render(
      <CardSimulacao item={item} mode="SAC" onToggle={onToggle} onPress={onPress} onDelete={onDelete} />
    );

    expect(getByText("R$ 12.100,00")).toBeTruthy();
    expect(queryByText("Parcela mensal")).toBeNull();
  });
});
