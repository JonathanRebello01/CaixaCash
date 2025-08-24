import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import SimulacaoCard from "../src/components/SimulacaoCard.jsx";

const mockItem = {
  produto: { title: "Empréstimo Pessoal" },
  cliente: { valorSimulacao: 1000, mesesSimulacao: 12 },
  simulacaoPRICE: { valorTotalComJuros: "1200.00", parcelaMensal: "100.00" },
  simulacaoSAC: { valorTotalComJuros: "1150.00" }
};

describe("SimulacaoCard", () => {
  it("renderiza dados do produto e cliente", () => {
    const { getByText } = render(
      <SimulacaoCard
        item={mockItem}
        mode="PRICE"
        onToggle={() => {}}
        onPress={() => {}}
      />
    );
    expect(getByText("Empréstimo Pessoal")).toBeTruthy();
    expect(getByText("Valor: R$ 1000")).toBeTruthy();
    expect(getByText("Prazo: 12 meses")).toBeTruthy();
    expect(getByText("Total com juros: R$ 1200.00")).toBeTruthy();
    expect(getByText("Parcela: R$ 100.00")).toBeTruthy();
  });

  it("chama onToggle ao clicar no botão de modo", () => {
    const onToggle = jest.fn();
    const { getByText } = render(
      <SimulacaoCard
        item={mockItem}
        mode="PRICE"
        onToggle={onToggle}
        onPress={() => {}}
      />
    );
    fireEvent.press(getByText("PRICE"));
    expect(onToggle).toHaveBeenCalled();
  });

  it("chama onPress ao clicar no card", () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <SimulacaoCard
        item={mockItem}
        mode="PRICE"
        onToggle={() => {}}
        onPress={onPress}
      />
    );
    fireEvent.press(getByText("Valor: R$ 1000"));
    expect(onPress).toHaveBeenCalled();
  });
});